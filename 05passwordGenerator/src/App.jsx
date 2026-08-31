import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [number, setNumber] = useState(false)
  const [char, setChar] = useState(false)
  const [password, setPassword] = useState("")

  const passwordGenerator = useCallback(() => {
  let pass = ""
  let str ="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
  if(number) str += "0123456789"
  if(char) str += "!@#$%^&*()_+"
  for(let i=0; i<= array.length; i++){
    let char = Math.floor(Math.random() * str.length + 1)
    pass = str.charAt(char)
  }
  setPassword(pass)
  }, [length, number, char, password])


  return (
    <>
<div className="w-full max-w-md mx-auto mt-10 p-4 bg-gray-800 rounded-lg shadow-md px-4 my-8 text-center">
  <h1 className="text-white mx-4 my-4">Password Generator</h1>
  <div className="flex flex-col gap-3 shadow rounded-lg overflow-hidden mb-4">
<input type="text" value={password} className="w-full outline-none py-3 px-3 bg-white rounded-lg" placeholder="Your Password" readOnly/>
<button className="outline-none bg-blue-600 text-white rounded-lg py-3 hover:bg-white hover:text-blue-500 cursor-pointer">Copy Password</button>
  </div>
  <div className="flex text-sm gap-x-2">

  </div>
</div>
    </>
  )
}

export default App
