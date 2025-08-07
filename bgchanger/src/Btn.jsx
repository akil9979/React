import { useState } from "react";

function Btn(props) {
//   const [bgColor, setBgColor] = useState("");
    console.log(props.color);
    
  

  return (
    <div  >
       <button onClick={() => props.onClick(props.color)} style={{border:"none",cursor: "pointer",borderRadius:"5px",padding:"10px 20px",margin:"10px",color:"white",background:props.color}}>
        {props.color}
       </button>
    </div>
  );
}

export default Btn;
