import {useState, useEffect} from 'react';

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [price, setPrice] = useState('');

  function load() {
    fetch('http://localhost:3000/books')
      .then(res => res.json())
      .then(setBooks);
  }

  useEffect(() => { load(); }, []);

  function add() {
    fetch('http://localhost:3000/books', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({title, author, price})
    }).then(() => {
      setTitle('');
      setAuthor('');
      setPrice('');
      load();
    });
  }

  return (
    <div>
      <h2>Online Book Store</h2>
      <input placeholder="Book Name" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Author" value={author} onChange={e => setAuthor(e.target.value)} />
      <input placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
      <button onClick={add}>Add Book</button>

      <h3>Available Books</h3>
      {books.map(b => <p>{b.title} - {b.author} - ₹{b.price}</p>)}
    </div>
  );
}

export default App;