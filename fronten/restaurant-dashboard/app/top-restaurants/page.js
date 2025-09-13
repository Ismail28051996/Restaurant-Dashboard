"use client";
import { useEffect, useState } from "react";
import api from "../../utils/api";

export default function TopRestaurants() {
    const [list, setList] = useState([]);
    useEffect(() => {
        api.get("/abc/top", { params: { limit: 3 } })
            .then(res => setList(res.data))
            .catch(err => console.error(err));
    }, []);
    return (
        <div className="p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">🏆 Top Restaurants by Revenue</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {list.map((item) => (
                    <div
                        key={item.restaurant_id}
                        className="bg-white shadow-md hover:shadow-lg rounded-2xl p-5 border border-gray-100 transition transform hover:-translate-y-1"
                    >
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-sm text-gray-500 font-medium">#{item.restaurant_id}</span>
                            <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-600 font-semibold">
                                {item.city}
                            </span>
                        </div>

                        <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>

                        <p className="mt-3 text-2xl font-bold text-blue-600">
                            ₹{item.revenue.toLocaleString("en-IN")}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
