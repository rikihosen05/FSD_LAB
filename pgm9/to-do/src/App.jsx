
import { useState } from 'react';

function Task({ name, deleteTask }) {
  return <p>{name} <button onClick={deleteTask}>Delete</button></p>;
}

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  function add() {
    if (task.trim()) {
      setTasks([...tasks, task]);
      setTask('');
    }
  }

  return (
    <div>
      <h2>To-do List</h2>
      <input value={task} onChange={e => setTask(e.target.value)} placeholder="Enter task" />
      <button onClick={add}>Add</button>

      {tasks.map((t, i) =>
        <Task key={i} name={t} deleteTask={() => setTasks(tasks.filter((_, j) => i !== j))} />
      )}
    </div>
  );
}
