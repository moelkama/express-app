const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({ status: "ok", version: process.env.VERSION });
});

app.listen(3000, () => console.log("running"));

