const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

const app = express();
const port = process.env.PORT || 4000;
const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || '';
const DB_NAME = process.env.DB_NAME || 'librarydb';
let pool;

app.use(cors({
  origin: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type'],
  credentials: true
}));
app.use(express.json());

async function createTables(connection) {
  await connection.query(`
    CREATE TABLE IF NOT EXISTS users (
      UserId INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL
    )
  `);

  await connection.query(`
    CREATE TABLE IF NOT EXISTS books (
      bookid INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      author VARCHAR(255) NOT NULL,
      publisher VARCHAR(255) NOT NULL,
      category VARCHAR(255) NOT NULL,
      quantity INT NOT NULL DEFAULT 0
    )
  `);

  await connection.query(`
    CREATE TABLE IF NOT EXISTS members (
      memberid INT AUTO_INCREMENT PRIMARY KEY,
      firstname VARCHAR(255) NOT NULL,
      lastname VARCHAR(255) NOT NULL,
      contactnumber VARCHAR(50) NOT NULL,
      email VARCHAR(255) NOT NULL,
      membershipdate DATE NOT NULL
    )
  `);

  await connection.query(`
    CREATE TABLE IF NOT EXISTS borrowing (
      borrowingid INT AUTO_INCREMENT PRIMARY KEY,
      memberid INT NOT NULL,
      bookid INT NOT NULL,
      borrowdate DATE NOT NULL,
      duedate DATE NOT NULL,
      status ENUM('returned', 'not returned') NOT NULL DEFAULT 'not returned',
      FOREIGN KEY (memberid) REFERENCES members(memberid) ON DELETE CASCADE,
      FOREIGN KEY (bookid) REFERENCES books(bookid) ON DELETE CASCADE
    )
  `);

  await connection.query(`
    CREATE TABLE IF NOT EXISTS \`returning\` (
      returningid INT AUTO_INCREMENT PRIMARY KEY,
      borrowingid INT NOT NULL UNIQUE,
      returndate DATE NOT NULL,
      fine DECIMAL(10,2) NOT NULL DEFAULT 0,
      FOREIGN KEY (borrowingid) REFERENCES borrowing(borrowingid) ON DELETE CASCADE
    )
  `);
}

async function initializeDatabase() {
  const initConnection = await mysql.createConnection({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD
  });

  await initConnection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
  await initConnection.query(`USE \`${DB_NAME}\``);
  await createTables(initConnection);
  await initConnection.end();

  pool = mysql.createPool({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });
}

function safeJsonError(res, err) {
  return res.status(500).json({ error: err.message || err.toString() });
}

app.post('/users/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await pool.execute('INSERT INTO users (username, password) VALUES (?, ?)', [username, hashedPassword]);
    res.json({ message: 'User created successfully.' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Username already exists.' });
    }
    safeJsonError(res, err);
  }
});

app.post('/users/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required.' });
    }

    const [rows] = await pool.execute('SELECT * FROM users WHERE username = ?', [username]);
    const user = rows[0];
    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    res.json({ user: { userId: user.UserId, username: user.username } });
  } catch (err) {
    safeJsonError(res, err);
  }
});

app.post('/users/logout', (_req, res) => {
  res.json({ message: 'Logged out successfully.' });
});

app.get('/books', async (_req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM books ORDER BY bookid DESC');
    res.json(rows);
  } catch (err) {
    safeJsonError(res, err);
  }
});

app.post('/books', async (req, res) => {
  try {
    const { title, author, publisher, category, quantity } = req.body;
    if (!title || !author || !publisher || !category) {
      return res.status(400).json({ error: 'Book title, author, publisher, and category are required.' });
    }
    await pool.execute(
      'INSERT INTO books (title, author, publisher, category, quantity) VALUES (?, ?, ?, ?, ?)',
      [title, author, publisher, category, Number(quantity) || 0]
    );
    res.json({ message: 'Book added successfully.' });
  } catch (err) {
    safeJsonError(res, err);
  }
});

app.put('/books/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, publisher, category, quantity } = req.body;
    await pool.execute(
      'UPDATE books SET title = ?, author = ?, publisher = ?, category = ?, quantity = ? WHERE bookid = ?',
      [title, author, publisher, category, Number(quantity) || 0, id]
    );
    res.json({ message: 'Book updated successfully.' });
  } catch (err) {
    safeJsonError(res, err);
  }
});

app.delete('/books/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.execute('DELETE FROM books WHERE bookid = ?', [id]);
    res.json({ message: 'Book deleted successfully.' });
  } catch (err) {
    safeJsonError(res, err);
  }
});

app.get('/members', async (_req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM members ORDER BY memberid DESC');
    res.json(rows);
  } catch (err) {
    safeJsonError(res, err);
  }
});

app.post('/members', async (req, res) => {
  try {
    const { firstname, lastname, contactnumber, email, membershipdate } = req.body;
    if (!firstname || !lastname || !contactnumber || !email || !membershipdate) {
      return res.status(400).json({ error: 'All member fields are required.' });
    }
    await pool.execute(
      'INSERT INTO members (firstname, lastname, contactnumber, email, membershipdate) VALUES (?, ?, ?, ?, ?)',
      [firstname, lastname, contactnumber, email, membershipdate]
    );
    res.json({ message: 'Member added successfully.' });
  } catch (err) {
    safeJsonError(res, err);
  }
});

app.put('/members/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { firstname, lastname, contactnumber, email, membershipdate } = req.body;
    await pool.execute(
      'UPDATE members SET firstname = ?, lastname = ?, contactnumber = ?, email = ?, membershipdate = ? WHERE memberid = ?',
      [firstname, lastname, contactnumber, email, membershipdate, id]
    );
    res.json({ message: 'Member updated successfully.' });
  } catch (err) {
    safeJsonError(res, err);
  }
});

app.delete('/members/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.execute('DELETE FROM members WHERE memberid = ?', [id]);
    res.json({ message: 'Member deleted successfully.' });
  } catch (err) {
    safeJsonError(res, err);
  }
});

app.get('/borrowings', async (_req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT b.borrowingid, b.memberid, b.bookid, b.borrowdate, b.duedate, b.status,
        m.firstname, m.lastname, bk.title AS bookTitle
      FROM borrowing b
      JOIN members m ON b.memberid = m.memberid
      JOIN books bk ON b.bookid = bk.bookid
      ORDER BY b.borrowingid DESC
    `);
    res.json(rows);
  } catch (err) {
    safeJsonError(res, err);
  }
});

app.post('/borrowings', async (req, res) => {
  try {
    const { memberid, bookid, borrowdate, duedate } = req.body;
    if (!memberid || !bookid || !borrowdate || !duedate) {
      return res.status(400).json({ error: 'Member, book, borrow date, and due date are required.' });
    }
    await pool.execute(
      'INSERT INTO borrowing (memberid, bookid, borrowdate, duedate) VALUES (?, ?, ?, ?)',
      [Number(memberid), Number(bookid), borrowdate, duedate]
    );
    res.json({ message: 'Borrowing record added successfully.' });
  } catch (err) {
    safeJsonError(res, err);
  }
});

app.put('/borrowings/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { borrowdate, duedate } = req.body;
    await pool.execute('UPDATE borrowing SET borrowdate = ?, duedate = ? WHERE borrowingid = ?', [borrowdate, duedate, id]);
    res.json({ message: 'Borrowing updated successfully.' });
  } catch (err) {
    safeJsonError(res, err);
  }
});

app.delete('/borrowings/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.execute('DELETE FROM borrowing WHERE borrowingid = ?', [id]);
    res.json({ message: 'Borrowing record deleted successfully.' });
  } catch (err) {
    safeJsonError(res, err);
  }
});

app.get('/returns', async (_req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT r.returningid, r.borrowingid, r.returndate, r.fine,
        b.memberid, b.bookid, b.borrowdate, b.duedate, b.status
      FROM \`returning\` r
      JOIN borrowing b ON r.borrowingid = b.borrowingid
      ORDER BY r.returningid DESC
    `);
    res.json(rows);
  } catch (err) {
    safeJsonError(res, err);
  }
});

app.post('/returns', async (req, res) => {
  try {
    const { borrowingid, returndate, fine } = req.body;
    if (!borrowingid || !returndate) {
      return res.status(400).json({ error: 'Borrowing record and return date are required.' });
    }

    const [borrowRows] = await pool.execute('SELECT * FROM borrowing WHERE borrowingid = ?', [Number(borrowingid)]);
    const borrowing = borrowRows[0];
    if (!borrowing) {
      return res.status(404).json({ error: 'Borrowing record not found.' });
    }

    if (borrowing.status === 'returned') {
      return res.status(400).json({ error: 'This borrowing has already been returned.' });
    }

    await pool.execute('INSERT INTO \`returning\` (borrowingid, returndate, fine) VALUES (?, ?, ?)', [Number(borrowingid), returndate, Number(fine) || 0]);
    await pool.execute('UPDATE borrowing SET status = ? WHERE borrowingid = ?', ['returned', Number(borrowingid)]);
    res.json({ message: 'Return recorded and borrowing status updated.' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Return record already exists for this borrowing.' });
    }
    safeJsonError(res, err);
  }
});

app.get('/reports/borrowings/daily', async (req, res) => {
  try {
    const date = req.query.date || new Date().toISOString().slice(0, 10);
    const [rows] = await pool.execute(`
      SELECT b.borrowingid, b.memberid, b.bookid, b.borrowdate, b.duedate, b.status,
        m.firstname, m.lastname, bk.title AS bookTitle
      FROM borrowing b
      JOIN members m ON b.memberid = m.memberid
      JOIN books bk ON b.bookid = bk.bookid
      WHERE b.borrowdate = ?
      ORDER BY b.borrowingid DESC
    `, [date]);
    res.json(rows);
  } catch (err) {
    safeJsonError(res, err);
  }
});

app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found.' });
});

initializeDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log('Library management API running on port', port);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
  });