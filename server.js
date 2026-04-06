const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "12345",
  database: "dorchat"
});

db.connect();

app.get("/", (req, res) => {
  res.send("Server running");
});

app.listen(3500, () => {
  console.log("Running...");
});