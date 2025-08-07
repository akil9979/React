import React, { useEffect, useState } from "react";
// import { data } from "react-router-dom";
// import { useParams } from "react-router-dom";
function Github() {
    const [data,setData]=useState([])
    useEffect(()=>{
        fetch('https://api.github.com/users/akil9979')
        .then((res)=>res.json())
        .then((data)=>setData(data))
    },[])
    return(
        <div className="bg-gray-600 text-center text-white p-4  text-3xl m-4"> Github followers:{data.followers}</div>
    );
}
export default Github;