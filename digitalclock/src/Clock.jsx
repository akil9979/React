import React from "react";
import { useState, useEffect } from "react";

function Clock() {
    const [time, setTime] = useState(new Date());
    useEffect(()=>{
        setInterval(()=>(setTime(new Date())),1000)
    },[])
    const formatTime = () => {
        let hours = time.getHours();
        let minutes = time.getMinutes();
        let seconds = time.getSeconds();
        return `${hours.toString().padStart(2, "0")}:${minutes
            .toString()
            .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    }
    return(
        <>
            <div  className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-gray-900 to-indigo-900 text-white">
             <h1 className="text-3xl font-bold mb-4 text-cyan-400 tracking-widest"> Dgital CLock</h1>
             <h2 className="text-6xl font-mono bg-white/10 px-8 py-4 rounded-2xl shadow-lg backdrop-blur-md border border-white/20
">{formatTime()}
             </h2>
            </div>
        </>
       
    );
}
export default Clock;