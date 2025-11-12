// File: routes/books.js

const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const dbPath = path.join(__dirname, '..', 'data', 'books.json');

function readDB() {
  return JSON.parse(fs.readFileSync(dbPath));
}

// ✅ Task 1: Get all books
router.get('/', (req, res) => {
  const books = readDB();
  res.json(books);
});

module.exports = router;
