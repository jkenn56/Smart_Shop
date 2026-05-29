import React, { useEffect, useState } from "react";
import { customerAPI } from "../services/api";
import { Modal, PageHeader, Empty, Loading } from "../components/UI";

const empty = { full_name: "", phone_number: "", email: "", address: "" };

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [search,    setSearch]    = useState("");
  const [modal,     setModal]     = useState(false);
  const [form,      setForm]      = useState(empty);
  const [editing,   setEditing]   = useState(null);
  const [error,     setError]     = useState("");
  const [loadError, setLoadError] = useState("");

  const load = async (s = "") => {
    setLoading(true);
    setLoadError("");
    try {
      const r = await customerAPI.getAll(s);
      setCustomers(r.data);
    } catch (err) {
      setLoadError(err.response?.data?.message || "Failed to load customers");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, []);

  const handleSearch = (e) => {
    e.preventDefault(); load(search);
  };

  const openAdd  = () => { setForm(empty); setEditing(null); setError(""); setModal(true); };
  const openEdit = (c) => { setForm({ full_name: c.full_name, phone_number: c.phone_number||"", email: c.email||"", address: c.address||"" }); setEditing(c.id); setError(""); setModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault(); setError("");
    try {
      if (editing) await customerAPI.update(editing, form);
      else         await customerAPI.create(form);
      setModal(false); load(search);
    } catch (err) { setError(err.response?.data?.message || "Error"); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this customer?")) return;
    try { await customerAPI.remove(id); load(search); }
    catch (err) { alert(err.response?.data?.message || "Cannot delete"); }
  };

  return (
    <div>
      <PageHeader
        title="Customers"
        subtitle="Manage customer information"
        action={<button className="btn-primary" onClick={openAdd}>+ Add Customer</button>}
      />

      {/* Search bar */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-5">
        <input
          className="form-input max-w-sm"
          placeholder="Search by name, phone or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className="btn-primary">Search</button>
        {search && <button type="button" className="btn-secondary" onClick={() => { setSearch(""); load(""); }}>Clear</button>}
      </form>

      <div className="card overflow-x-auto">
        <table className="tbl w-full">
          <thead>
            <tr><th>#</th><th>Customer ID</th><th>Full Name</th><th>Phone</th><th>Email</th><th>Address</th><th>Registered</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {loading ? <Loading /> : loadError ? <Empty message={loadError} /> : customers.length === 0 ? <Empty message="No customers found" /> :
              customers.map((c, i) => (
                <tr key={c.id}>
                  <td className="text-gray-400">{i + 1}</td>
                  <td className="font-mono text-xs text-gray-500">CUST-{String(c.id).padStart(3,"0")}</td>
                  <td className="font-medium">{c.full_name}</td>
                  <td>{c.phone_number || "—"}</td>
                  <td>{c.email || "—"}</td>
                  <td>{c.address || "—"}</td>
                  <td className="text-gray-400 text-xs">{new Date(c.registration_date).toLocaleDateString()}</td>
                  <td className="space-x-2">
                    <button className="text-sky-600 hover:text-sky-800 text-sm font-semibold" onClick={() => openEdit(c)}>Edit</button>
                    <button className="btn-danger" onClick={() => handleDelete(c.id)}>Delete</button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <Modal title={editing ? "Edit Customer" : "Register Customer"} onClose={() => setModal(false)}>
          {error && <div className="bg-red-50 text-red-600 rounded-lg px-3 py-2 text-sm mb-4">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="form-label">Full Name *</label>
              <input className="form-input" value={form.full_name} onChange={(e) => setForm({...form, full_name: e.target.value})} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="form-label">Phone Number</label>
                <input className="form-input" value={form.phone_number} onChange={(e) => setForm({...form, phone_number: e.target.value})} />
              </div>
              <div>
                <label className="form-label">Email</label>
                <input className="form-input" type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
              </div>
            </div>
            <div>
              <label className="form-label">Address</label>
              <textarea className="form-input" rows={2} value={form.address} onChange={(e) => setForm({...form, address: e.target.value})} />
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="btn-primary flex-1">{editing ? "Update Customer" : "Register Customer"}</button>
              <button type="button" className="btn-secondary flex-1" onClick={() => setModal(false)}>Cancel</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
