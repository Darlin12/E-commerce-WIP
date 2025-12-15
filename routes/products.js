const express = require("express");
const pool = require("../db");
const path = require("path");

const router = express.Router();

router.get("/", async (req, res) => {
  res.sendFile(path.join(__dirname, "../views/products.html"));
});

router.get("/api/products", async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM products WHERE active = true"
  );
  res.json(result.rows);
});

router.get("/product/:id", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/product-detail.html"));
});

router.get("/api/product/:id", async (req, res) => {
  const { id } = req.params;
  const result = await pool.query(
    "SELECT * FROM products WHERE id = $1",
    [id]
  );
  res.json(result.rows[0]);
});

module.exports = router;