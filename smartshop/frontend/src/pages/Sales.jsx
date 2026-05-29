import React, { useEffect, useState } from "react";
import { salesAPI, customerAPI, productAPI } from "../services/api";
import { Modal, PageHeader, Money, Empty, Loading } from "../components/UI";

export default function Sales() {
  const [sales,     setSales]     = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products,  setProducts]  = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [modal,     setModal]     = useState(false);
  const [form,      setForm]      = useState({ customer_id: "", product_id: "", quantity: 1 });
  const [selected,  setSelected]  = useState(null); // selected product object
  const [error,     setError]     = useState("");
  const [loadError, setLoadError] = useState("");

  const load = async () => {
    setLoading(true);
    setLoadError("");
    try {
      const [s, c, p] = await Promise.all([salesAPI.getAll(), customerAPI.getAll(), productAPI.getAll()]);
      setSales(s.data); setCustomers(c.data); setProducts(p.data);
    } catch (err) {
      setLoadError(err.response?.data?.message || "Failed to load sales data");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, []);

  const openModal = () => { setForm({ customer_id: "", product_id: "", quantity: 1 }); setSelected(null); setError(""); setModal(true); };

  const onProductChange = (id) => {
    const p = products.find((pr) => String(pr.id) === String(id));
    setSelected(p || null);
    setForm((f) => ({ ...f, product_id: id }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setError("");
    try {
      await salesAPI.create(form);
      setModal(false); load();
    } catch (err) { setError(err.response?.data?.message || "Error"); }
  };

  const totalPreview = selected ? Number(selected.price) * Number(form.quantity) : 0;

  return (
    <div>
      <PageHeader
        title="Sales"
        subtitle="Record and manage sales transactions"
        action={<button className="btn-primary" onClick={openModal}>+ Record Sale</button>}
      />

      <div className="card overflow-x-auto">
        <table className="tbl w-full">
          <thead>
            <tr><th>#</th><th>Sale ID</th><th>Customer Name</th><th>Product Name</th><th>Qty</th><th>Unit Price</th><th>Total Price</th><th>Sale Date</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {loading ? <Loading /> : loadError ? <Empty message={loadError} /> : sales.length === 0 ? <Empty message="No sales recorded yet" /> :
              sales.map((s, i) => (
                <tr key={s.id}>
                  <td className="text-gray-400">{i + 1}</td>
                  <td className="font-mono text-xs text-gray-500">SALE-{String(s.id).padStart(4,"0")}</td>
                  <td className="font-medium">{s.customer_name}</td>
                  <td>{s.product_name}</td>
                  <td>{s.quantity}</td>
                  <td><Money value={s.unit_price} /></td>
                  <td className="font-bold text-emerald-600"><Money value={s.total_price} /></td>
                  <td className="text-gray-400 text-xs">{new Date(s.sale_date).toLocaleString()}</td>
                  <td>
                    <button className="btn-danger" onClick={async () => { if (window.confirm("Delete sale?")) { await salesAPI.remove(s.id); load(); } }}>Delete</button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <Modal title="Record New Sale" onClose={() => setModal(false)}>
          {error && <div className="bg-red-50 text-red-600 rounded-lg px-3 py-2 text-sm mb-4">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* FK SELECT — Customer */}
            <div>
              <label className="form-label">Select Customer *</label>
              <select className="form-input" value={form.customer_id} onChange={(e) => setForm({...form, customer_id: e.target.value})} required>
                <option value="">— Choose Customer —</option>
                {customers.map((c) => <option key={c.id} value={c.id}>{c.full_name} — {c.phone_number}</option>)}
              </select>
            </div>

            {/* FK SELECT — Product */}
            <div>
              <label className="form-label">Select Product *</label>
              <select className="form-input" value={form.product_id} onChange={(e) => onProductChange(e.target.value)} required>
                <option value="">— Choose Product —</option>
                {products.filter(p => p.quantity > 0).map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.product_name} — {Number(p.price).toLocaleString()} RWF (Stock: {p.quantity})
                  </option>
                ))}
              </select>
            </div>

            {/* Quantity */}
            <div>
              <label className="form-label">Quantity *</label>
              <input className="form-input" type="number" min="1"
                max={selected ? selected.quantity : 999}
                value={form.quantity}
                onChange={(e) => setForm({...form, quantity: e.target.value})}
                required />
              {selected && <p className="text-xs text-gray-400 mt-1">Available stock: {selected.quantity}</p>}
            </div>

            {/* Auto-calculated total */}
            {selected && (
              <div className="bg-sky-50 border border-sky-200 rounded-lg p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Unit Price:</span>
                  <span className="font-semibold"><Money value={selected.price} /></span>
                </div>
                <div className="flex justify-between text-base mt-2 border-t border-sky-200 pt-2">
                  <span className="font-bold text-[#0f2044]">Total Price:</span>
                  <span className="font-bold text-emerald-600 text-lg"><Money value={totalPreview} /></span>
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button type="submit" className="btn-primary flex-1">Record Sale</button>
              <button type="button" className="btn-secondary flex-1" onClick={() => setModal(false)}>Cancel</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
