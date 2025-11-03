import { useState } from 'react'
import './App.scss'

import Navbar from "./components/Navbar"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <main className='main-wrapper'>
        <h1>Welcome</h1>
      </main>
      <footer>
        
      </footer>
    </>
  )
}

export default App
