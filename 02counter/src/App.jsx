import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  // let counter = 12

  const [count, setCounter] = useState(15)

  const addValue = () => {
    console.log("value added", count)
    setCounter(count + 1)
  }
  const removeValue = () => {
    console.log("value removed", count)
    setCounter(count - 1)
  }

  return (
    <>
    <h1>gautam</h1>
    <h2>counter value : {count}</h2>
    <button onClick={addValue}>add value</button>
    <button onClick={removeValue}>remove value</button>
    </>
  )
}

export default App
