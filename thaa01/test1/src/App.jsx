import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [Name,setName]=useState('')

    useEffect(()=>{
      document.title=`count :${Name}`
    },[Name])
  
  

  return (
    <>
      <h1>useeffect challange</h1>
      <div>
      <span>count:{count}</span>
      </div>
      <div>
      <button onClick={()=>{setCount(count+1)}} style={{backgroundColor:'blue'}}>increment</button>  
      </div>   

      <label >Name:
      <input onChange={(e)=>(setName(e.target.value))} type="text" / ></label>    
      <div>my name :{Name}</div> 
      
    </>
  )
}

export default App
