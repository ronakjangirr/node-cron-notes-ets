// routes.js
import express from "express";
import querystring from "querystring";

const router = express.Router();

// 1. Real-life Use Case: Handling Search Queries in a Server-
// Imagine you’re building a backend that receives a GET request like: http://localhost:8080/search?keyword=apple&category=fruit&sort=price

// You want to:
// Parse this query string,
// Extract useful data,
// Maybe perform a database search based on it.
router.get("/search", (req, res) => {
  // Express already gives us parsed query as req.query
  const expressQuery = req.query;

  // Manually parse from raw URL query
  const rawQuery = req._parsedUrl.query; // "keyword=apple&category=fruit&sort=price"
  const parsedQuery = querystring.parse(rawQuery);

  console.log("📦 Raw Query String:", rawQuery);
  console.log("🧩 Parsed Query Object:", parsedQuery);

  const { keyword, category, sort } = parsedQuery;

  // Mock Data
  const products = [
    { name: "Apple", category: "fruit", price: 50 },
    { name: "Banana", category: "fruit", price: 30 },
    { name: "Carrot", category: "vegetable", price: 20 },
  ];

  // Filter based on category
  const filtered = products.filter((item) => item.category === category);

  // Respond with JSON
  res.json({
    message: `Results for "${keyword}" in category "${category}" sorted by "${sort}"`,
    total: filtered.length,
    data: filtered,
  });
});



// 2. Build Query String:
//Visit: http://localhost:8080/build-query
//Output: Generated Query String: search=mango&category=fruit&sort=rating

router.get("/build-query", (req, res) => {
  const params = {
    search: "mango",
    category: "fruit",
    sort: "rating",
  };

  const queryStr = querystring.stringify(params);
  res.send(`Generated Query String: ${queryStr}`);
});

export default router;
