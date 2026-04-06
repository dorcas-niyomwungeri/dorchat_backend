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

app.post("/user", (req, res) => {
  const username = req.body.username;
  const email = req.body.email;

  const sql = "INSERT INTO users (username, email) VALUES (?, ?)";
  db.query(sql, [username, email], (err, result) => {
    if (err) {
      res.send("Error");
    } else {
      res.send("User added");
    }
  });
});

app.listen(3500, () => {
  console.log("Running...");
});