const express = require("express");
const pool = require("../db");
const path = require("path");

const router = express.Router();

router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/admin.html"));
});

router.post("/product", async (req, res) => {
  const { name, description, price, stock } = req.body;
  await pool.query(
    "INSERT INTO products (name, description, price, stock) VALUES ($1,$2,$3,$4)",
    [name, description, price, stock]
  );
  res.redirect("/admin");
});

module.exports = router;