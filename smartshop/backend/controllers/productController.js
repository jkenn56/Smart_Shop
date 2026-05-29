const db = require("../config/db");

exports.getAll = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.*, c.name AS category_name
      FROM products p JOIN categories c ON p.category_id = c.id
      ORDER BY p.created_at DESC`);
    res.json(rows);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.getOne = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT p.*, c.name AS category_name FROM products p
       JOIN categories c ON p.category_id = c.id WHERE p.id=?`, [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: "Product not found" });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.create = async (req, res) => {
  try {
    const { product_name, category_id, quantity, price } = req.body;
    if (!product_name || !category_id || quantity == null || !price)
      return res.status(400).json({ message: "All fields required" });
    const [r] = await db.query(
      "INSERT INTO products (product_name,category_id,quantity,price) VALUES(?,?,?,?)",
      [product_name, category_id, quantity, price]);
    res.status(201).json({ id: r.insertId, message: "Product created" });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.update = async (req, res) => {
  try {
    const { product_name, category_id, quantity, price } = req.body;
    await db.query(
      "UPDATE products SET product_name=?,category_id=?,quantity=?,price=? WHERE id=?",
      [product_name, category_id, quantity, price, req.params.id]);
    res.json({ message: "Product updated" });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.remove = async (req, res) => {
  try {
    await db.query("DELETE FROM products WHERE id=?", [req.params.id]);
    res.json({ message: "Product deleted" });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.getCategories = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM categories ORDER BY name");
    res.json(rows);
  } catch (e) { res.status(500).json({ message: e.message }); }
};
