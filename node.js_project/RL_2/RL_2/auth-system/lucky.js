const express = require('express');
const app = express();
const mysql = require('mysql2');
const cors = require('cors');
app.use(cors());


// Koresha middleware kugira ngo Express isome JSON
app.use(express.json());

// 👉 Connection na database
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "nodejs"
});

// Kugenzura niba database yifungura neza
db.connect(function (err) {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("✅ Database connected successfully!");
});

// ✅ Route: Gusoma ibintu byose muri table `contact`
app.get('/', (req, res) => {
  const sql = 'SELECT * FROM contact';
  db.query(sql, (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// ✅ Route: Example yoroheje
app.get('/rl', (req, res) => {
  res.send("Hello world 👋");
});

// ✅ Route: Gukora “INSERT”
app.post('/', (req, res) => {
  const { name, email, subject } = req.body;
  const sql = 'INSERT INTO contact (name, email, subject) VALUES (?, ?, ?)';
  const values = [name, email, subject];

  db.query(sql, values, (err, result) => {
    if (err) throw err;
    res.json({ message: "✅ Record inserted successfully", result });
  });
});

// ✅ Route: Gukora “UPDATE”
app.put('/:id', (req, res) => {
  const { name, email, subject } = req.body;
  const id = parseInt(req.params.id);
  const sql = 'UPDATE contact SET name=?, email=?, subject=? WHERE st_id=?';
  const values = [name, email, subject, id];

  db.query(sql, values, (err, result) => {
    if (err) throw err;
    res.json({ message: "✅ Record updated successfully", result });
  });
});

// ✅ Route: Gukora “DELETE”
app.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const sql = 'DELETE FROM contact WHERE st_id=?';
  db.query(sql, [id], (err, result) => {
    if (err) throw err;
    res.json({ message: "🗑️ Record deleted successfully", result });
  });
});

// ✅ Gutangiza server
app.listen(3000, () => {
  console.log("🚀 Server listening on port 3000");
});
