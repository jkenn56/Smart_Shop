import React, { useEffect, useState } from "react";
import { productAPI } from "../services/api";
import { Modal, PageHeader, Money, Empty, Loading } from "../components/UI";

const empty = { product_name: "", category_id: "", quantity: "", price: "" };

export default function Products() {
  const [products,   setProducts]   = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [modal,      setModal]      = useState(false);
  const [form,       setForm]       = useState(empty);
  const [editing,    setEditing]    = useState(null);
  const [error,      setError]      = useState("");
  const [loadError,  setLoadError]  = useState("");

  const load = async () => {
    setLoading(true);
    setLoadError("");
    try {
      const [p, c] = await Promise.all([productAPI.getAll(), productAPI.getCategories()]);
      setProducts(p.data); setCategories(c.data);
    } catch (err) {
      setLoadError(err.response?.data?.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, []);

  const openAdd  = () => { setForm(empty); setEditing(null); setError(""); setModal(true); };
  const openEdit = (p) => { setForm({ product_name: p.product_name, category_id: p.category_id, quantity: p.quantity, price: p.price }); setEditing(p.id); setError(""); setModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault(); setError("");
    try {
      if (editing) await productAPI.update(editing, form);
      else         await productAPI.create(form);
      setModal(false); load();
    } catch (err) { setError(err.response?.data?.message || "Error"); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try { await productAPI.remove(id); load(); }
    catch (err) { alert(err.response?.data?.message || "Cannot delete"); }
  };

  return (
    <div>
      <PageHeader
        title="Products"
        subtitle="Manage your product inventory"
        action={<button className="btn-primary" onClick={openAdd}>+ Add Product</button>}
      />

      <div className="card overflow-x-auto">
        <table className="tbl w-full">
          <thead>
            <tr><th>#</th><th>Product Name</th><th>Category</th><th>Qty</th><th>Price</th><th>Created</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {loading ? <Loading /> : loadError ? <Empty message={loadError} /> : products.length === 0 ? <Empty message="No products found" /> :
              products.map((p, i) => (
                <tr key={p.id}>
                  <td className="text-gray-400">{i + 1}</td>
                  <td className="font-medium">{p.product_name}</td>
                  <td><span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full">{p.category_name}</span></td>
                  <td><span className={`font-semibold ${p.quantity < 5 ? "text-red-600" : "text-gray-700"}`}>{p.quantity}</span></td>
                  <td className="font-semibold text-emerald-600"><Money value={p.price} /></td>
                  <td className="text-gray-400 text-xs">{new Date(p.created_at).toLocaleDateString()}</td>
                  <td className="space-x-2">
                    <button className="text-sky-600 hover:text-sky-800 text-sm font-semibold" onClick={() => openEdit(p)}>Edit</button>
                    <button className="btn-danger" onClick={() => handleDelete(p.id)}>Delete</button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <Modal title={editing ? "Edit Product" : "Add New Product"} onClose={() => setModal(false)}>
          {error && <div className="bg-red-50 text-red-600 rounded-lg px-3 py-2 text-sm mb-4">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="form-label">Product Name *</label>
              <input className="form-input" value={form.product_name} onChange={(e) => setForm({...form, product_name: e.target.value})} required />
            </div>
            {/* FK SELECT — Category */}
            <div>
              <label className="form-label">Category *</label>
              <select className="form-input" value={form.category_id} onChange={(e) => setForm({...form, category_id: e.target.value})} required>
                <option value="">— Select Category —</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="form-label">Quantity *</label>
                <input className="form-input" type="number" min="0" value={form.quantity} onChange={(e) => setForm({...form, quantity: e.target.value})} required />
              </div>
              <div>
                <label className="form-label">Price (RWF) *</label>
                <input className="form-input" type="number" min="0" value={form.price} onChange={(e) => setForm({...form, price: e.target.value})} required />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="btn-primary flex-1">{editing ? "Update Product" : "Add Product"}</button>
              <button type="button" className="btn-secondary flex-1" onClick={() => setModal(false)}>Cancel</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
