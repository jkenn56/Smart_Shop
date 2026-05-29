const db = require("../config/db");

// A. Daily Sales Report — filter by specific date
exports.dailyReport = async (req, res) => {
  try {
    const { date } = req.query; // e.g. 2026-05-29
    if (!date) return res.status(400).json({ message: "date query param required (YYYY-MM-DD)" });
    const [rows] = await db.query(`
      SELECT s.id AS sale_id, c.full_name AS customer_name, p.product_name,
             s.quantity, s.unit_price, s.total_price, s.sale_date
      FROM sales s
      JOIN customers c ON s.customer_id = c.id
      JOIN products  p ON s.product_id  = p.id
      WHERE DATE(s.sale_date) = ?
      ORDER BY s.sale_date DESC`, [date]);
    const total = rows.reduce((sum, r) => sum + Number(r.total_price), 0);
    res.json({ date, sales: rows, total_revenue: total });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// B. Monthly Sales Report — filter by date range
exports.monthlyReport = async (req, res) => {
  try {
    const { start_date, end_date } = req.query;
    if (!start_date || !end_date)
      return res.status(400).json({ message: "start_date and end_date required" });
    const [rows] = await db.query(`
      SELECT s.id AS sale_id, c.full_name AS customer_name, p.product_name,
             s.quantity, s.unit_price, s.total_price, s.sale_date
      FROM sales s
      JOIN customers c ON s.customer_id = c.id
      JOIN products  p ON s.product_id  = p.id
      WHERE DATE(s.sale_date) BETWEEN ? AND ?
      ORDER BY s.sale_date DESC`, [start_date, end_date]);
    const total = rows.reduce((sum, r) => sum + Number(r.total_price), 0);
    res.json({ start_date, end_date, sales: rows, total_revenue: total });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// C. Product Stock Report
exports.stockReport = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.id, p.product_name, c.name AS category, p.price,
             p.quantity AS available_stock,
             COALESCE(SUM(s.quantity), 0) AS sold_stock
      FROM products p
      JOIN categories c ON p.category_id = c.id
      LEFT JOIN sales s ON s.product_id = p.id
      GROUP BY p.id
      ORDER BY p.product_name`);
    res.json(rows);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// D. Customer Purchase Report
exports.customerReport = async (req, res) => {
  try {
    const { customer_id } = req.query;
    if (!customer_id) return res.status(400).json({ message: "customer_id required" });
    const [[customer]] = await db.query("SELECT * FROM customers WHERE id=?", [customer_id]);
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    const [purchases] = await db.query(`
      SELECT s.id AS sale_id, p.product_name, s.quantity, s.unit_price, s.total_price, s.sale_date
      FROM sales s JOIN products p ON s.product_id = p.id
      WHERE s.customer_id = ?
      ORDER BY s.sale_date DESC`, [customer_id]);
    const total = purchases.reduce((sum, p) => sum + Number(p.total_price), 0);
    res.json({ customer, purchases, total_spent: total });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// Dashboard Stats
exports.dashboardStats = async (req, res) => {
  try {
    const [[{ total_products }]] = await db.query("SELECT COUNT(*) AS total_products FROM products");
    const [[{ total_customers }]] = await db.query("SELECT COUNT(*) AS total_customers FROM customers");
    const [[{ total_sales }]] = await db.query("SELECT COUNT(*) AS total_sales FROM sales");
    const [[{ total_revenue }]] = await db.query("SELECT COALESCE(SUM(total_price),0) AS total_revenue FROM sales");
    const [recent] = await db.query(`
      SELECT s.id, c.full_name AS customer_name, p.product_name, s.total_price, s.sale_date
      FROM sales s JOIN customers c ON s.customer_id=c.id JOIN products p ON s.product_id=p.id
      ORDER BY s.sale_date DESC LIMIT 5`);
    res.json({ total_products, total_customers, total_sales, total_revenue, recent_sales: recent });
  } catch (e) { res.status(500).json({ message: e.message }); }
};
