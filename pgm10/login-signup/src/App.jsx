
import { useState } from 'react';

export default function App() {
  const [signup, setSignup] = useState(false);

  return (
    <div>
      <h2>{signup ? 'Signup' : 'Login'}</h2>

      <form onSubmit={e => {
        e.preventDefault();
        alert(signup ? 'Signup Successful!' : 'Login Successful!');
      }}>
        {signup && <input placeholder="Name" required />}
        <br></br><input type="email" placeholder="Email" required /><br></br>
        <input type="password" placeholder="Password" required /><br></br>
        <button>{signup ? 'Signup' : 'Login'}</button>
      </form>

      <p onClick={() => setSignup(!signup)}>
        {signup ? 'Already have an account? Login' : 'New user? Signup'}
      </p>
    </div>
  );
}
