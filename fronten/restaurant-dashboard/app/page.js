"use client";
import { useEffect, useState } from "react";
import api from "../utils/api";
import Link from "next/link";

export default function HomePage() {
  const [restaurants, setRestaurants] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [meta, setMeta] = useState(null);
  const perPage = 20;

  useEffect(() => {
    fetchData();
  }, [page]);

  const fetchData = async () => {
    try {
      const res = await api.get("/restaurants", { params: { page, per_page: perPage, q: search } });
      setRestaurants(res.data.data || []);
      setMeta({
        current_page: res.data.current_page,
        last_page: res.data.last_page,
        total: res.data.total,
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = () => {
    setPage(1);
    fetchData();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-600">Restaurants</h2>
        <div className="flex gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="border rounded p-2"
          />
          <button onClick={handleSearch} className="bg-blue-600 text-white px-4 py-2 rounded">Search</button>
        </div>
      </div>


      <div className="bg-white shadow border border-gray-300 overflow-hidden">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border text-left text-black font-semibold">Name</th>
              <th className="p-3 border text-left text-black font-semibold">City</th>
              <th className="p-3 border text-left text-black font-semibold">Cuisine</th>
            </tr>
          </thead>
          <tbody>
            {restaurants.map((r) => (
              <tr key={r.id} className="odd:bg-gray-50 hover:bg-gray-100">
                <td className="p-3 border text-gray-800">
                  <Link href={`/restaurant/${r.id}`} className="text-blue-600 hover:underline">
                    {r.name}
                  </Link>
                </td>
                <td className="p-3 border text-gray-700">{r.city || r.location || "—"}</td>
                <td className="p-3 border text-gray-700">{r.cuisine || (r.meta && r.meta.cuisine) || "—"}</td>
              </tr>
            ))}
          </tbody>

        </table>

        <div className="p-4 flex items-center border justify-between">
          <div className="text-black">Showing {meta ? meta.total : restaurants.length} results</div>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={meta && meta.current_page === 1}
              className="px-3 py-1 border rounded disabled:opacity-50 text-black"
            >
              Prev
            </button>
            <div className="px-3 py-1 border rounded text-black">Page {meta ? meta.current_page : 1} / {meta ? meta.last_page : 1}</div>
            <button
              onClick={() => setPage(p => (meta && p < meta.last_page ? p + 1 : p))}
              disabled={meta && meta.current_page === meta.last_page}
              className="px-3 py-1 border rounded  disabled:opacity-50 text-black"
            >
              Next
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
