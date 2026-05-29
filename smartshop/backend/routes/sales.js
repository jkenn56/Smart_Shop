const r = require("express").Router();
const c = require("../controllers/salesController");
const { protect } = require("../middleware/auth");
r.get("/",       protect, c.getAll);
r.post("/",      protect, c.create);
r.delete("/:id", protect, c.remove);
module.exports = r;
