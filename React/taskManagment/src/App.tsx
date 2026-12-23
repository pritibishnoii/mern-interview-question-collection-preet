
import {useState} from 'react';
import './App.css'
import Login from './components/Login';

function App() {


  const [ user, setUser ] = useState(null);


  const onHandle = ({email}) => {
    setUser(email)
  }
  return (
    <>
      <div>
        hello this is simple react app created by me🤗
        {user ? <h1>Hello {user.email}</h1> : <Login onLogin={onHandle} />}
      </div>
    </>
  );
}

export default App
