const r = require("express").Router();
const c = require("../controllers/customerController");
const { protect } = require("../middleware/auth");
r.get("/",       protect, c.getAll);
r.get("/:id",    protect, c.getOne);
r.post("/",      protect, c.create);
r.put("/:id",    protect, c.update);
r.delete("/:id", protect, c.remove);
module.exports = r;
