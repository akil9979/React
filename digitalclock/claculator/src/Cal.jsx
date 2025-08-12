import React from "react";
import { useState } from "react";


function Cal() {
    
    const [result, setResult] = useState("");
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");  
    function add(e) 
    {
            e.preventDefault();
            setResult(Number(num1)+Number(num2));
    } 
    function sub(e) 
    {
            e.preventDefault();
            setResult(Number(num1)-Number(num2));
    } 
    function Handlesubmit(){
      return (
        <h3 className="font font-mono text-2xl">Your result is :{result}</h3>
      )
        
    }
    return (
        <div >
            <form  className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-gray-900 to-indigo-900 text-white">
            <h1 className="bg-black rounded-2xl font-mono text-3xl px-4 py-2">Calculator</h1>
            <p>enter num1</p>
            <input type="number" value={num1} onChange={(e)=>(setNum1(e.target.value))} className="border border-white/20 m-2"/>
            <p>enter num2</p>
            <input type="number" value={num2} onChange={(e)=>(setNum2(e.target.value))} className="border border-white/20 m-2"/>
            <ul className="flex flex-row ">
                <li className="text-1xl font-mono bg-white/10 px-4 py-2 rounded-2xl shadow-lg backdrop-blur-md border border-white/20 mx-2"><button onClick={add} className="cursor-pointer">Add</button></li>
                <li className="text-1xl font-mono bg-white/10 px-4 py-2 rounded-2xl shadow-lg backdrop-blur-md border border-white/20"><button onClick={sub} className="cursor-pointer">Sub</button></li>
            </ul>
             <div>
                <Handlesubmit />
             </div>
            {/* <button type="submit">submit</button> */}
            </form>
        </div>
    )
}
export default Cal; 