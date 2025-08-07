import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Cards from './card'

function App() {
  const [count, setCount] = useState(0)
  let obj={
    username:"akil",
    id:45
  };
  
  return (
    <>
     <h1 className='text-black'>tailwind css</h1>
     <Cards user="adil"/>
     <Cards user={obj.username}/>

    </>
  )
}

export default App
