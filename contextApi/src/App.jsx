
import { useState } from 'react'
import './App.css'
import Login from './context/component/Login'
import Profile from './context/component/Profile'
import Usercontextprovider from './context/Usercontextprovider'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Usercontextprovider>
      <h1>Context api</h1>
      <Login/>
      <Profile/>
    </Usercontextprovider>
  )
}

export default App;
