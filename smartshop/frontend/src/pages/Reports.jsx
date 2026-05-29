import React, { useState, useEffect } from "react";
import { reportAPI, customerAPI } from "../services/api";
import { PageHeader, Money, Empty } from "../components/UI";

// ── Shared report table header ───────────────────────────────────
const ReportTable = ({ cols, rows, total }) => (
  <div className="card mt-5">
    <div className="overflow-x-auto">
      <table className="tbl w-full">
        <thead><tr>{cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
        <tbody>
          {rows.length === 0 ? <Empty message="No data for selected period" /> :
            rows.map((r, i) => (
              <tr key={r.sale_id || i}>
                <td className="text-gray-400">{i + 1}</td>
                <td className="font-medium">{r.customer_name}</td>
                <td>{r.product_name}</td>
                <td>{r.quantity}</td>
                <td><Money value={r.unit_price} /></td>
                <td className="font-semibold text-emerald-600"><Money value={r.total_price} /></td>
                <td className="text-gray-400 text-xs">{new Date(r.sale_date).toLocaleString()}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
    {rows.length > 0 && (
      <div className="mt-4 flex justify-end">
        <div className="bg-[#0f2044] text-white px-6 py-3 rounded-xl">
          <span className="text-blue-300 text-sm">Total Revenue: </span>
          <span className="font-bold text-lg ml-2">{Number(total).toLocaleString()} RWF</span>
        </div>
      </div>
    )}
  </div>
);

const SALE_COLS = ["#", "Customer", "Product", "Qty", "Unit Price", "Total", "Date"];

const PrintButton = () => (
  <button type="button" className="btn-secondary print-hidden" onClick={() => window.print()}>
    Print Report
  </button>
);

const ReportTitle = ({ title, subtitle }) => (
  <div className="hidden print:block mb-4">
    <h1 className="text-2xl font-bold text-[#0f2044]">SmartShop</h1>
    <h2 className="text-xl font-bold text-gray-900 mt-2">{title}</h2>
    {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
    <p className="text-xs text-gray-500 mt-1">Printed on {new Date().toLocaleString()}</p>
  </div>
);

// ═══════════════════════════════════════════════════════════
// A. Daily Sales Report
// ═══════════════════════════════════════════════════════════
export function DailyReport() {
  const [date,    setDate]    = useState(new Date().toISOString().slice(0,10));
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  const load = async () => {
    setLoading(true); setError("");
    try { const r = await reportAPI.daily(date); setData(r.data); }
    catch (e) { setError(e.response?.data?.message || "Error"); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <PageHeader
        title="Daily Sales Report"
        subtitle="Filter sales by a specific date"
        action={data && <PrintButton />}
      />
      <div className="card flex flex-wrap gap-4 items-end print-hidden">
        <div>
          <label className="form-label">Select Date</label>
          <input className="form-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <button className="btn-primary" onClick={load} disabled={loading}>{loading ? "Loading..." : "Generate Report"}</button>
      </div>
      {error && <div className="bg-red-50 text-red-600 rounded-lg px-4 py-3 mt-4 text-sm">{error}</div>}
      {data && (
        <div className="print-area">
          <ReportTitle title="Daily Sales Report" subtitle={`Date: ${data.date}`} />
          <ReportTable cols={SALE_COLS} rows={data.sales} total={data.total_revenue} />
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// B. Monthly Sales Report
// ═══════════════════════════════════════════════════════════
export function MonthlyReport() {
  const [start,   setStart]   = useState("");
  const [end,     setEnd]     = useState("");
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  const load = async () => {
    if (!start || !end) return setError("Please select both start and end date");
    setLoading(true); setError("");
    try { const r = await reportAPI.monthly(start, end); setData(r.data); }
    catch (e) { setError(e.response?.data?.message || "Error"); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <PageHeader
        title="Monthly Sales Report"
        subtitle="Filter sales by date range"
        action={data && <PrintButton />}
      />
      <div className="card flex flex-wrap gap-4 items-end print-hidden">
        <div>
          <label className="form-label">Start Date</label>
          <input className="form-input" type="date" value={start} onChange={(e) => setStart(e.target.value)} />
        </div>
        <div>
          <label className="form-label">End Date</label>
          <input className="form-input" type="date" value={end} onChange={(e) => setEnd(e.target.value)} />
        </div>
        <button className="btn-primary" onClick={load} disabled={loading}>{loading ? "Loading..." : "Generate Report"}</button>
      </div>
      {error && <div className="bg-red-50 text-red-600 rounded-lg px-4 py-3 mt-4 text-sm">{error}</div>}
      {data && (
        <div className="print-area">
          <ReportTitle title="Monthly Sales Report" subtitle={`From ${data.start_date} to ${data.end_date}`} />
          <ReportTable cols={SALE_COLS} rows={data.sales} total={data.total_revenue} />
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// C. Product Stock Report
// ═══════════════════════════════════════════════════════════
export function StockReport() {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try { const r = await reportAPI.stock(); setData(r.data); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <PageHeader title="Product Stock Report" subtitle="Available vs sold stock per product"
        action={
          <div className="flex gap-3 print-hidden">
            {data && <PrintButton />}
            <button className="btn-primary" onClick={load} disabled={loading}>{loading ? "Loading..." : "Load Report"}</button>
          </div>
        }
      />
      {data && (
        <div className="print-area">
          <ReportTitle title="Product Stock Report" subtitle="Available vs sold stock per product" />
          <div className="card mt-5 overflow-x-auto">
          <table className="tbl w-full">
            <thead>
              <tr><th>#</th><th>Product Name</th><th>Category</th><th>Price</th><th>Available Stock</th><th>Sold Stock</th></tr>
            </thead>
            <tbody>
              {data.length === 0 ? <Empty message="No products" /> :
                data.map((p, i) => (
                  <tr key={p.id}>
                    <td className="text-gray-400">{i + 1}</td>
                    <td className="font-medium">{p.product_name}</td>
                    <td><span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full">{p.category}</span></td>
                    <td><Money value={p.price} /></td>
                    <td>
                      <span className={`font-bold ${Number(p.available_stock) < 5 ? "text-red-600" : "text-emerald-600"}`}>
                        {p.available_stock}
                      </span>
                    </td>
                    <td className="font-bold text-sky-600">{p.sold_stock}</td>
                  </tr>
                ))}
            </tbody>
          </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// D. Customer Purchase Report
// ═══════════════════════════════════════════════════════════
export function CustomerReport() {
  const [customers, setCustomers] = useState([]);
  const [custId,    setCustId]    = useState("");
  const [data,      setData]      = useState(null);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState("");

  useEffect(() => {
    customerAPI.getAll()
      .then((r) => setCustomers(r.data))
      .catch((e) => setError(e.response?.data?.message || "Failed to load customers"));
  }, []);

  const load = async () => {
    if (!custId) return setError("Please select a customer");
    setLoading(true); setError("");
    try { const r = await reportAPI.customer(custId); setData(r.data); }
    catch (e) { setError(e.response?.data?.message || "Error"); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <PageHeader
        title="Customer Purchase Report"
        subtitle="All purchases made by a selected customer"
        action={data && <PrintButton />}
      />
      <div className="card flex flex-wrap gap-4 items-end print-hidden">
        <div className="flex-1 min-w-64">
          {/* FK SELECT — Customer */}
          <label className="form-label">Select Customer</label>
          <select className="form-input" value={custId} onChange={(e) => setCustId(e.target.value)}>
            <option value="">— Choose a Customer —</option>
            {customers.map((c) => <option key={c.id} value={c.id}>{c.full_name} — {c.phone_number}</option>)}
          </select>
        </div>
        <button className="btn-primary" onClick={load} disabled={loading}>{loading ? "Loading..." : "Generate Report"}</button>
      </div>
      {error && <div className="bg-red-50 text-red-600 rounded-lg px-4 py-3 mt-4 text-sm">{error}</div>}
      {data && (
        <div className="print-area">
          <ReportTitle title="Customer Purchase Report" subtitle={`Customer: ${data.customer.full_name}`} />
          <div className="card mt-5 bg-[#0f2044] text-white">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div><p className="text-blue-300 text-xs">Customer</p><p className="font-bold">{data.customer.full_name}</p></div>
              <div><p className="text-blue-300 text-xs">Phone</p><p className="font-bold">{data.customer.phone_number || "—"}</p></div>
              <div><p className="text-blue-300 text-xs">Email</p><p className="font-bold">{data.customer.email || "—"}</p></div>
              <div><p className="text-blue-300 text-xs">Total Spent</p><p className="font-bold text-sky-400 text-lg">{Number(data.total_spent).toLocaleString()} RWF</p></div>
            </div>
          </div>
          <div className="card mt-4 overflow-x-auto">
            <table className="tbl w-full">
              <thead><tr><th>#</th><th>Product</th><th>Quantity</th><th>Unit Price</th><th>Total Price</th><th>Date</th></tr></thead>
              <tbody>
                {data.purchases.length === 0 ? <Empty message="No purchases found" /> :
                  data.purchases.map((p, i) => (
                    <tr key={p.sale_id}>
                      <td className="text-gray-400">{i + 1}</td>
                      <td className="font-medium">{p.product_name}</td>
                      <td>{p.quantity}</td>
                      <td><Money value={p.unit_price} /></td>
                      <td className="font-semibold text-emerald-600"><Money value={p.total_price} /></td>
                      <td className="text-gray-400 text-xs">{new Date(p.sale_date).toLocaleString()}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
