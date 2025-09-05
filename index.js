const express = require('express');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const books = require('./books');

const app = express();
app.use(bodyParser.json());

const accessTokenSecret = 'youraccesstokensecret'; // Change this to a strong secret
const users = []; // In-memory users array

// Middleware for authentication
const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader) {
    const token = authHeader.split(' ')[1];
    jwt.verify(token, accessTokenSecret, (err, user) => {
      if (err) {
        return res.sendStatus(403);
      }
      req.user = user;
      next();
    });
  } else {
    res.sendStatus(401);
  }
};

// Task 1: Get all books
app.get('/', (req, res) => {
  res.json(books);
});

// Task 2: Get book by ISBN
app.get('/isbn/:isbn', (req, res) => {
  const book = books.find(b => b.ISBN === req.params.isbn);
  if (book) res.json(book);
  else res.status(404).json({ message: 'Book not found' });
});

// Task 3: Get books by author
app.get('/author/:author', (req, res) => {
  const result = books.filter(b => b.author === req.params.author);
  res.json(result);
});

// Task 4: Get books by title
app.get('/title/:title', (req, res) => {
  const result = books.filter(b => b.title === req.params.title);
  res.json(result);
});

// Task 5: Get reviews for a book
app.get('/review/:isbn', (req, res) => {
  const book = books.find(b => b.ISBN === req.params.isbn);
  if (book) res.json(book.reviews);
  else res.status(404).json({ message: 'Book not found' });
});

// Task 6: Register new user
app.post('/register', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'Username and password required' });
  if (users.find(u => u.username === username)) return res.status(409).json({ message: 'User exists' });
  users.push({ username, password });
  res.json({ message: 'User registered' });
});

// Task 7: Login
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    const accessToken = jwt.sign({ username: user.username }, accessTokenSecret);
    res.json({ accessToken });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

// Task 8: Add/modify review (authenticated)
app.put('/auth/review/:isbn', authenticateJWT, (req, res) => {
  const book = books.find(b => b.ISBN === req.params.isbn);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  book.reviews[req.user.username] = req.body.review;
  res.json({ message: 'Review added/updated' });
});

// Task 9: Delete review (authenticated)
app.delete('/auth/review/:isbn', authenticateJWT, (req, res) => {
  const book = books.find(b => b.ISBN === req.params.isbn);
  if (!book || !book.reviews[req.user.username]) return res.status(404).json({ message: 'Review not found' });
  delete book.reviews[req.user.username];
  res.json({ message: 'Review deleted' });
});

app.listen(3000, () => console.log('Server running on port 3000'));