
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Tes server
app.get("/api/status", (req, res) => {
  res.json({
    success: true,
    message: "Server Yonathan Developer berhasil berjalan!"
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
