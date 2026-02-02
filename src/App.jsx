import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { cards } from './data/data'
import { Cards } from './components/Cards'

function App() {
  const [count, setCount] = useState(0)

  const addToCard = () => {
    setCount(prev => prev + 1)
  }

  return (
    <>
     <Cards cards={cards} onAdd={addToCard}/><br/>
      {count}
    </>
  )
}

export default App
