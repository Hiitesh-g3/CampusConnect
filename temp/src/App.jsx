import { useState } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import './App.css'
import Home from "./pages/Home";
import Login from "./pages/Login"
import { Outlet } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Outlet/>
    </>
  )
}

export default App
