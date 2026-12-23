/** @format */


import { useState } from 'react';

const Login = ({onLogin}) => {
    const [email, setEmail] = useState("");
    const [ password, setPassword ] = useState("");


    

    const handleSubmit = (e) => {
        e.preventDefault()
         onLogin({ email, password });
}

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Email</label>
        <input
          type="text"
          name={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div>
        <label>Password</label>
        <input
          type="password"
          name={password}
          onChange={(e) => setPassword(e.target.value)}
        />
          </div>
          <button disabled={!email || !password}>Login</button>
    </form>
  );
}

export default Login