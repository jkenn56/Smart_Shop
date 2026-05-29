import React, { useEffect, useState } from "react";
import { reportAPI } from "../services/api";
import { StatCard, Money } from "../components/UI";
import { PageHeader } from "../components/UI";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportAPI.dashboard()
      .then((r) => setStats(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-20 text-sky-400">Loading dashboard...</div>;
  if (!stats)  return <div className="text-center py-20 text-red-400">Failed to load stats</div>;

  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Welcome to SmartShop Sales Management System" />

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        <StatCard label="Total Products"  value={stats.total_products}  icon="📦" color="bg-[#1a3a6b]" />
        <StatCard label="Total Customers" value={stats.total_customers} icon="👥" color="bg-[#0f2044]" />
        <StatCard label="Total Sales"     value={stats.total_sales}     icon="💳" color="bg-sky-500" />
        <StatCard label="Revenue (RWF)"   value={Number(stats.total_revenue).toLocaleString()} icon="💰" color="bg-emerald-600" />
      </div>

      {/* Recent sales */}
      <div className="card">
        <h3 className="font-bold text-[#0f2044] text-lg mb-4">Recent Sales</h3>
        <div className="overflow-x-auto">
          <table className="tbl w-full">
            <thead>
              <tr>
                <th>#</th><th>Customer</th><th>Product</th><th>Total</th><th>Date</th>
              </tr>
            </thead>
            <tbody>
              {stats.recent_sales.length === 0 && (
                <tr><td colSpan={5} className="text-center py-8 text-gray-400">No sales yet</td></tr>
              )}
              {stats.recent_sales.map((s, i) => (
                <tr key={s.id}>
                  <td className="text-gray-400">{i + 1}</td>
                  <td className="font-medium">{s.customer_name}</td>
                  <td>{s.product_name}</td>
                  <td className="font-semibold text-emerald-600"><Money value={s.total_price} /></td>
                  <td className="text-gray-500">{new Date(s.sale_date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
