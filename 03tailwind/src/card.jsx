import React from 'react'

function Cards(props) {
   console.log(props.user);
   
    return (
      <>
         <h1>cards</h1>
         <button>{props.user}</button>
      </>
    )
  }
  
  export default Cards