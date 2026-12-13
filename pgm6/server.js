
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

mongoose.connect('mongodb+srv://rikihosen6122_db_user:3TpXKGLENIh4OZAt@cluster0.8dk1vta.mongodb.net/');

const Task = mongoose.model('Task', {
    name: String,
    status: { type: String, default: 'Pending' }
});

// CREATE
app.post('/tasks', async (req, res) => {
    res.json(await Task.create(req.body));
});

// READ
app.get('/tasks', async (req, res) => {
    res.json(await Task.find());
});

// UPDATE task and status
app.put('/tasks/:id', async (req, res) => {
    res.json(await Task.findByIdAndUpdate(
        req.params.id, req.body, { returnDocument: 'after' }
    ));
});

// DELETE
app.delete('/tasks/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.send('Task Deleted');
});

app.listen(3000, () => console.log('Server running'));
