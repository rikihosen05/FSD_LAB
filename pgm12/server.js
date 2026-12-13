const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb+srv://rikihosen6122_db_user:3TpXKGLENIh4OZAt@cluster0.8dk1vta.mongodb.net/');

const Book = mongoose.model('Book', {
  title: String,
  author: String,
  price: Number
});

app.get('/books', async (req, res) => res.json(await Book.find()));

app.post('/books', async (req, res) => {
  await Book.create(req.body);
  res.send('Book added');
});

app.listen(3000, () => console.log("Server running"));