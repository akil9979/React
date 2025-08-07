import React, { useEffect, useState } from "react";
function Usecurrency(currency) {
    const [data,setdata]=useState({})
    useEffect(()=>{
        fetch(`https://api.frankfurter.app/latest?amount=1&from=${currency}`)
        .then((res)=>res.json())
        .then((res) => setdata(res.rates))
    },[currency])
    return data;
}

export default Usecurrency;