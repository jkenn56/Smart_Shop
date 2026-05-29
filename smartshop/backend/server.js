require("dotenv").config();
const express = require("express");
const cors    = require("cors");
const app     = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth",     require("./routes/auth"));
app.use("/api/products", require("./routes/products"));
app.use("/api/customers",require("./routes/customers"));
app.use("/api/sales",    require("./routes/sales"));
app.use("/api/reports",  require("./routes/reports"));

app.get("/api/health", (_, res) => res.json({ status: "ok", app: "SmartShop" }));
app.use((_, res) => res.status(404).json({ message: "Route not found" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 SmartShop API running on http://localhost:${PORT}`));
