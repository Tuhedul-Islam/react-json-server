import React, { useEffect, useState, useRef, useCallback } from 'react'
import './App.css'
import axios from 'axios';
import TitleComponent from './components/TitleComponent';
import Message from './components/Message';
import { HelmetProvider } from 'react-helmet-async';

function App() {

  const userRef = useRef(false);
  const [userData, setUserData] = useState([]);

  const [count, setCount] = useState(0);
  const [toggle, setToggle] = useState(false);

  const fetchData = async () => {
    try {

      const currentState = userRef.current;
      if (currentState) return;
      userRef.current = true;

      const response = await axios.get('http://localhost:8000/users');
      setUserData(response.data);

    } catch (error) {
      console.error('Error fetching data:', error);
    }
    
  };

  useEffect(() => {
    // Using Axios to Fetch Data
    fetchData();

    //Alternative Fetch Method
    // try {
    //   const currentState = userRef.current;
    //   if (currentState) return;
    //   userRef.current = true;

    //   fetch('http://localhost:8000/users') //Here Used Json Created Server Database
    //   .then(res => res.json())
    //   .then(data => {
    //     setUserData(data);
    //   });

    // }catch (error) {
    //   console.log("Error fetching user data:", error);
    // }
  }, [])

  console.log(userData)

  //When Count is passed as dependency and also count is changed then Message component re-renders
  const handleCount = useCallback(() => {
    setCount(count + 1);
  }, [count]);



  return (
    <>
      <HelmetProvider>
        {console.log('APP rendering')}
        <TitleComponent title="User List" />

        <hr />
        <button onClick={() => setToggle(!toggle)}>Toggle</button>
        <br />
        Toggle is {toggle ? 'ON' : 'OFF'}
        <br />
        Count: {count}
        <br />
        <Message count={count} handleCount={handleCount} />
        {/* Alternative */}
        {/* <Message count={count} handleCount={setCount} /> */}
        <hr />
        

        {
          userData.map((user) => (
            <div 
              key={user.id} 
              className="user-card" 
              style={{'border': '1px solid blue', 'marginBottom': '10px', 'padding': " 5px"}}
            >
              <h2>{user.name}</h2>
              <p>Email: {user.email}</p>
              <p>Username: {user.username}</p>
            </div>
          ))
        }
        
      </HelmetProvider>
    </>
  )
}

export default App
