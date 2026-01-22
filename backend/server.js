const express = require("express");
const cors = require("cors");
const data = require("./data.json");

const app = express();
const PORT = 3000;

app.use(cors());

app.get("/api/portfolio", (req, res) => {
  res.json(data);
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
