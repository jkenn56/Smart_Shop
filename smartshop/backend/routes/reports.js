const r = require("express").Router();
const c = require("../controllers/reportController");
const { protect } = require("../middleware/auth");
r.get("/dashboard", protect, c.dashboardStats);
r.get("/daily",     protect, c.dailyReport);
r.get("/monthly",   protect, c.monthlyReport);
r.get("/stock",     protect, c.stockReport);
r.get("/customer",  protect, c.customerReport);
module.exports = r;
