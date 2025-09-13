"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../../utils/api";
import { Line } from "react-chartjs-2";
import "chart.js/auto";

export default function RestaurantTrends() {
  const { id } = useParams();
  const [trends, setTrends] = useState({ daily: [], aov: [], peak_hour_per_day: [] });
  const [startDate, setStartDate] = useState(() => {
    const d = new Date(); d.setDate(d.getDate() - 6); // last 7 days
    return d.toISOString().slice(0, 10);
  });
  const [endDate, setEndDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [loading, setLoading] = useState(false);

  useEffect(() => { if (id) fetchTrends(); }, [id]);

  const fetchTrends = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/restaurants/${id}/trends`, {
        params: { start_date: startDate, end_date: endDate }
      });
      // Controller returned: { daily, aov, peak_hour_per_day }
      setTrends(res.data || {});
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  };

  const labels = trends.daily.map(d => d.date);
  const revenue = trends.daily.map(d => d.total_revenue);
  const orders = trends.daily.map(d => d.orders_count);
  const aov = trends.aov ? trends.aov.map(x => x.avg_order_value) : [];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Restaurant #{id} - Trends</h2>
        <div className="flex items-center gap-2">
          <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="border p-2 rounded" />
          <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="border p-2 rounded" />
          <button onClick={fetchTrends} className="bg-blue-600 text-white px-4 py-2 rounded">Apply</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Daily Revenue & Orders</h3>
          <Line data={{
            labels,
            datasets: [
              { label: 'Revenue', data: revenue, borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.2)', fill: true },
              { label: 'Orders', data: orders, borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.2)', fill: true, yAxisID: 'orders' }
            ]
          }} options={{ responsive: true, interaction: { mode: 'index' } }} />
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Avg Order Value</h3>
          <Line data={{ labels, datasets: [{ label: 'AOV', data: aov, borderColor: '#f97316', fill: false }] }} />
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-3 text-blue">Daily Table</h3>
        <table className="w-full text-left">
          <thead className="bg-gray-500">
            <tr><th className="p-2">Date</th><th className="p-2">Orders</th><th className="p-2">Revenue</th><th className="p-2">AOV</th><th className="p-2">Peak Hour</th></tr>
          </thead>
          <tbody>
            {trends.daily.map((d, i) => {
              const aovItem = trends.aov?.find(x => x.date === d.date);
              const peak = trends.peak_hour_per_day?.find(p => p.date === d.date);
              return (
                <tr key={d.date} className="odd:bg-gray-500">
                  <td className="p-2 border">{d.date}</td>
                  <td className="p-2 border">{d.orders_count}</td>
                  <td className="p-2 border">₹{d.total_revenue}</td>
                  <td className="p-2 border">₹{aovItem?.avg_order_value ?? (d.orders_count ? (d.total_revenue / d.orders_count).toFixed(2) : 0)}</td>
                  <td className="p-2 border">{peak ? `${peak.peak_hour}:00` : '-'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
