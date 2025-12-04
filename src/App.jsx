import React, { useEffect, useState, useRef } from 'react'
import './App.css'
import axios from 'axios';

function App() {

  const userRef = useRef(false);
  const [userData, setUserData] = useState([]);

  const fetchData = async () => {
    try {

      const currentState = userRef.current;
      if (currentState) return;
      userRef.current = true;

      const response = await axios.get('http://localhost:3001/users');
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

    //   fetch('http://localhost:3001/users') //Here Used Json Created Server Database
    //   .then(res => res.json())
    //   .then(data => {
    //     setUserData(data);
    //   });

    // }catch (error) {
    //   console.log("Error fetching user data:", error);
    // }
  }, [])

  console.log(userData)



  return (
    <>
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
    </>
  )
}

export default App
