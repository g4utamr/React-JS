import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState("olive")

  return (
    <>
    <div className="w-full h-screen" style={{backgroundColor: "#111111"}}>
      <div classsName="fixed flex flex-wrap justify-center text-white bottom-4 inset-x-0 px-4 width-4xl ">test</div>
    </div>
    </>
  )
}

export default App
