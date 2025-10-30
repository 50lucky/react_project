const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json()); // Gushyira mu bikorwa JSON body

// Connection na database
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nodejs'
});

// Reba niba connection ikora
db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('✅ Database connected successfully!');
});

// Routes za API

// Gusoma contact
app.get('/', (req, res) => {
  const sql = 'SELECT * FROM contact';
  db.query(sql, (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

app.get('/display', (req, res) => {
  res.send('<h1>Muraho! Iyi ni page ya display</h1>');
});

app.get('/contacts', (req, res) => {
  const sql = 'SELECT * FROM contact';
  db.query(sql, (err, results) => {
    if (err) throw err;
    // Shyiraho HTML yerekana amakuru
    let html = '<h1>Contacts List</h1><ul>';
    results.forEach(contact => {
      html += `<li>Name: ${contact.name} - Phone: ${contact.phone}</li>`;
    });
    html += '</ul>';
    res.send(html);
  });
});

// // Gukora registration
// app.post('/register', async (req, res) => {
//   const { username, email, password } = req.body;
//   try {
//     const [existingUser] = await new Promise((resolve, reject) => {
//       db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
//         if (err) reject(err);
//         resolve(results);
//       });
//     });
//     if (existingUser.length > 0) {
//       return res.status(400).json({ message: 'Email already registered' });
//     }
//     const hashedPassword = await bcrypt.hash(password, 10);
//     await new Promise((resolve, reject) => {
//       db.query(
//         'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
//         [username, email, hashedPassword],
//         (err, results) => {
//           if (err) reject(err);
//           resolve(results);
//         }
//       );
//     });
//     res.json({ message: 'Registration successful' });
//   } catch (err) {
//     res.status(500).json({ message: 'Server error' });
//   }
// });

app.post('/register', (req, res) => {
  const { username, email, password } = req.body;
  
  // Reba niba amakuru yose ariho
  if (!username || !email || !password) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  // Shyiramo code yo kwinjiza mu database, urugero:
  const sql = 'INSERT INTO users (username, email, password) VALUES (?, ?, ?)';
  db.query(sql, [username, email, password], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Server error' });
    }
    res.json({ message: 'User registered successfully' });
  });
});

// Gukora login
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const [user] = await new Promise((resolve, reject) => {
      db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id }, 'your_secret_key', { expiresIn: '1h' });
    res.json({ message: 'Login successful', token });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Gutangiza server
app.listen(3000, () => {
  console.log('🚀 Server is running on port 3000');
});