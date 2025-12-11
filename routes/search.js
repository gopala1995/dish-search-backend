// routes/search.js
const express = require('express');
const router = express.Router();
const pool = require('../db');


router.get('/dishes', async (req, res) => {
  try {
    const rawName = req.query.name;
    const minPrice = parseFloat(req.query.minPrice);
    const maxPrice = parseFloat(req.query.maxPrice);

    if (!rawName) {
      return res.status(400).json({ error: "Query param 'name' is required" });
    }
    if (Number.isNaN(minPrice) || Number.isNaN(maxPrice)) {
      return res.status(400).json({ error: "Query params 'minPrice' and 'maxPrice' are required and must be numbers" });
    }
    if (minPrice > maxPrice) {
      return res.status(400).json({ error: "'minPrice' cannot be greater than 'maxPrice'" });
    }

    const nameLike = `%${rawName.toLowerCase()}%`;

    const sql = `
      SELECT
        r.id AS restaurantId,
        r.name AS restaurantName,
        r.city AS city,
        m.name AS dishName,
        m.price AS dishPrice,
        COUNT(o.id) AS orderCount
      FROM restaurants r
      JOIN menu_items m ON m.restaurant_id = r.id
      LEFT JOIN orders o ON o.menu_item_id = m.id
      WHERE LOWER(m.name) LIKE ?
        AND m.price BETWEEN ? AND ?
      GROUP BY r.id, m.id
      HAVING orderCount > 0
      ORDER BY orderCount DESC
      LIMIT 10;
    `;

    const [rows] = await pool.query(sql, [nameLike, minPrice, maxPrice]);

    const restaurants = rows.map(row => ({
      restaurantId: row.restaurantId,
      restaurantName: row.restaurantName,
      city: row.city,
      dishName: row.dishName,
      dishPrice: Number(row.dishPrice),
      orderCount: Number(row.orderCount)
    }));

    return res.json({ restaurants });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
