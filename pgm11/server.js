
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb+srv://rikihosen6122_db_user:3TpXKGLENIh4OZAt@cluster0.8dk1vta.mongodb.net/')

const Task = mongoose.model('Task', {
  name: String
});

app.get('/tasks', async (req, res) => res.json(await Task.find()));

app.post('/tasks', async (req, res) => {
  res.json(await Task.create({name: req.body.name}));
});

app.delete('/tasks/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({message: 'Deleted'});
});

app.listen(3000, () => console.log('Server running'));
