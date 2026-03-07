const express = require("express");
const cors = require("cors"); // CORS support


const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); // Allow cross-origin requests
app.use(express.json());

// POST endpoint
app.post("/webhook", (req, res) => {
  const { data } = req.body;

// Validate data
  if (!data || typeof data !== "string") {
    return res.status(400).json({ error: "Invalid input" });
  }
  const sorted = data.toLowerCase().split("").sort();

  res.json({
    word: sorted
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});