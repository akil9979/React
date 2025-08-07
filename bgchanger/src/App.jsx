import { useState } from "react";
import Btn from "./Btn";

function App() {
  const [bgColor, setBgColor] = useState("green");
  function bgchange(color) {
    setBgColor(color);
  }
  

  return (
    <div  style={{ background:bgColor,height:"100vh", width:'100%',display:"flex", alignItems:"center", justifyContent:"center"}}>
        <Btn color="green" onClick={bgchange}/>
        <Btn color="red" onClick={bgchange}/>
        <Btn color="blue" onClick={bgchange}/>
        <Btn color="black" onClick={bgchange}/>


    </div>
  );
}

export default App;
