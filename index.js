require("dotenv").config();
const express = require("express");
const path = require("path");

const productRoutes = require("./routes/products");
const adminRoutes = require("./routes/admin");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use("/", productRoutes);
app.use("/admin", adminRoutes);

app.listen(80, () => {
  console.log("SkyStore running on port 80");
});