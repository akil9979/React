import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
    let [count,setcounter]=useState(0)
    
    const addvalue=()=>{
      if (count==10) {
        alert("now the acount is full")
        return count
      }
      else{
     setcounter(count+1);
      }
    }
    const removevalue=()=>{
      if (count==0) {
        alert("count is empty")
        return count;
      }
      else{
      setcounter(count-1);
        
      }

    }
  return (
    <>
     <h1>akil rizwani</h1>
     <h2>counter :{count}</h2>
     <button onClick={addvalue}>
      add value
     </button>
     <br />
     <button onClick={removevalue}>remove value</button>
    </>


  )
}

export default App
