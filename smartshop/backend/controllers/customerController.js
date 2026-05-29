const db = require("../config/db");

exports.getAll = async (req, res) => {
  try {
    const { search } = req.query;
    let q = "SELECT * FROM customers";
    let params = [];
    if (search) {
      q += " WHERE full_name LIKE ? OR phone_number LIKE ? OR email LIKE ?";
      params = [`%${search}%`, `%${search}%`, `%${search}%`];
    }
    q += " ORDER BY registration_date DESC";
    const [rows] = await db.query(q, params);
    res.json(rows);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.getOne = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM customers WHERE id=?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: "Customer not found" });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.create = async (req, res) => {
  try {
    const { full_name, phone_number, email, address } = req.body;
    if (!full_name) return res.status(400).json({ message: "Full name required" });
    const [r] = await db.query(
      "INSERT INTO customers (full_name,phone_number,email,address) VALUES(?,?,?,?)",
      [full_name, phone_number||"", email||"", address||""]);
    res.status(201).json({ id: r.insertId, message: "Customer registered" });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.update = async (req, res) => {
  try {
    const { full_name, phone_number, email, address } = req.body;
    await db.query(
      "UPDATE customers SET full_name=?,phone_number=?,email=?,address=? WHERE id=?",
      [full_name, phone_number, email, address, req.params.id]);
    res.json({ message: "Customer updated" });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.remove = async (req, res) => {
  try {
    await db.query("DELETE FROM customers WHERE id=?", [req.params.id]);
    res.json({ message: "Customer deleted" });
  } catch (e) { res.status(500).json({ message: e.message }); }
};
