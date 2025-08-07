import { useState,useContext}from "react";
import React  from "react";
import Usercontext from "../Usercontext";
 function Login(){
    const [username,setusername]=useState('');
    const [password,setpassword]=useState('');
    const {setuser}=useContext(Usercontext)
    const handlesubmit=(e)=>{
        e.preventDefault()
        setuser({username,password})
    }
    return(
        <div>
            <h1>Login</h1>
            <input value={username} onChange={(e)=>setusername(e.target.value)} type="text" placeholder="username" />
            {"  "}
            <input type="text" placeholder="password" value={password} onChange={(e)=>setpassword(e.target.value)} />
            <button onClick={handlesubmit}> Submit</button>

        </div>

    );

 }
 export default Login;