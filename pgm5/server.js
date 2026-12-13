
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

mongoose.connect('mongodb+srv://rikihosen6122_db_user:3TpXKGLENIh4OZAt@cluster0.8dk1vta.mongodb.net/contactmanager');

const Contact = mongoose.model('Contact', {
  name: String,
  phone: String
});

app.get('/contacts', async (req, res) => {
  res.json(await Contact.find());
});

app.post('/contacts', async (req, res) => {
  res.json(await Contact.create(req.body));
});

app.put('/contacts/:id', async (req, res) => {
  res.json(await Contact.findByIdAndUpdate(req.params.id, req.body, {new:true}));
});

app.delete('/contacts/:id', async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.send('Contact Deleted');
});

app.listen(3000, () => console.log('Server running'));