const db = require("../config/db");

exports.getAll = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT s.*, c.full_name AS customer_name, p.product_name
      FROM sales s
      JOIN customers c ON s.customer_id = c.id
      JOIN products  p ON s.product_id  = p.id
      ORDER BY s.sale_date DESC`);
    res.json(rows);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.create = async (req, res) => {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    const { customer_id, product_id, quantity } = req.body;
    if (!customer_id || !product_id || !quantity)
      return res.status(400).json({ message: "customer_id, product_id and quantity required" });

    // fetch current product price & stock
    const [[product]] = await conn.query("SELECT price, quantity FROM products WHERE id=?", [product_id]);
    if (!product) return res.status(404).json({ message: "Product not found" });
    if (product.quantity < quantity)
      return res.status(400).json({ message: `Only ${product.quantity} units in stock` });

    const unit_price  = product.price;
    const total_price = unit_price * quantity;

    // insert sale
    const [r] = await conn.query(
      "INSERT INTO sales (customer_id,product_id,quantity,unit_price,total_price) VALUES(?,?,?,?,?)",
      [customer_id, product_id, quantity, unit_price, total_price]);

    // deduct stock
    await conn.query("UPDATE products SET quantity = quantity - ? WHERE id=?", [quantity, product_id]);

    await conn.commit();
    res.status(201).json({ id: r.insertId, total_price, message: "Sale recorded" });
  } catch (e) {
    await conn.rollback();
    res.status(500).json({ message: e.message });
  } finally { conn.release(); }
};

exports.remove = async (req, res) => {
  try {
    await db.query("DELETE FROM sales WHERE id=?", [req.params.id]);
    res.json({ message: "Sale deleted" });
  } catch (e) { res.status(500).json({ message: e.message }); }
};
