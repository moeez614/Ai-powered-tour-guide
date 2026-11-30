import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState()
  useEffect(() => {
      fetch("http://localhost:4000/api/message")
      .then((res) => res.json())
      .then((data) => setCount(data.message))
      .catch((err) =>{
        console.error("error from message" , err)
      })
  }, [])

  return (
    <>
      <h1>welcome from client</h1>
      <h2>{count}</h2>
    </>
  )
}

export default App
