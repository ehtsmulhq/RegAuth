// Import modules
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const session = require('express-session');
const path = require('path');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// ✅ Session setup
app.use(session({
  secret: 'simpleSecret', // change this in production
  resave: false,
  saveUninitialized: false
}));

// ✅ MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/registrationdb')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.log('❌ MongoDB error:', err));

// ✅ Schema
const userSchema = new mongoose.Schema({
  fname: String,
  lname: String,
  address: String,
  gender: String,
  dob: String,
  email: String,
  password: String
});
const User = mongoose.model('User', userSchema);

// ---------- ROUTES ----------

// Landing Page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'landing.html'));
});

// Registration Page
app.get('/register', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Login Page
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'login.html'));
});

// Register User
app.post('/register', async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send('<h3>Registration successful!</h3><a href="/login">Go to Login</a>');
});

// Login User
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });

  if (!user) {
    return res.send('<h3>Invalid credentials</h3><a href="/login">Try again</a>');
  }

  req.session.user = user;
  res.redirect('/dashboard');
});

// Dashboard (Protected)
app.get('/dashboard', (req, res) => {
  if (!req.session.user) {
    return res.send('<h3>Please login first</h3><a href="/login">Login</a>');
  }
  res.send(`
    <h2>Welcome, ${req.session.user.fname}!</h2>
    <p>Email: ${req.session.user.email}</p>
    <a href="/logout">Logout</a>
  `);
});

// Logout (for user and admin)
app.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
});

// ---------- ADMIN LOGIN ROUTES ----------

// Admin Login Page
app.get('/admin-login', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin-login.html'));
});

// Hardcoded admin credentials
const ADMIN = {
  username: 'admin',
  password: '1234'
};

// Admin Login Action
app.post('/admin/login', (req, res) => {
  const { username, password } = req.body;

  if (username === ADMIN.username && password === ADMIN.password) {
    req.session.isAdmin = true;
    res.redirect('/admin');
  } else {
    res.send('<h3>Invalid Admin Credentials</h3><a href="/admin-login">Try again</a>');
  }
});

// Admin Page (Protected)
app.get('/admin', (req, res) => {
  if (!req.session.isAdmin) {
    return res.send('<h3>Access Denied. Please <a href="/admin-login">Login as Admin</a></h3>');
  }
  res.sendFile(path.join(__dirname, 'admin.html'));
});

// Get All Users (for table)
app.get('/admin/users', async (req, res) => {
  if (!req.session.isAdmin) return res.status(403).send('Forbidden');
  const users = await User.find();
  res.json(users);
});

// Delete User
app.delete('/admin/delete/:id', async (req, res) => {
  if (!req.session.isAdmin) return res.status(403).send('Forbidden');
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'User deleted' });
});

// ✅ Update User (name, address, dob)
app.put('/admin/update/:id', async (req, res) => {
  if (!req.session.isAdmin) return res.status(403).send('Forbidden');
  const { fname, lname, address, dob } = req.body;
  await User.findByIdAndUpdate(req.params.id, { fname, lname, address, dob });
  res.json({ message: 'User updated successfully' });
});

// ---------- SERVER START ----------
app.listen(3000, () => console.log('🚀 Server running at http://localhost:3000'));
