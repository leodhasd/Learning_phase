import React from "react";
import { useState } from "react";
const Static = ()=>{
    const[furniture,setFurniture]=useState({
        name : "chair",
        screw:100,
        wheels:50,
        seat:50,
        available:true,
        price:1000
    })
    console.log(furniture);
    function changename(){
        setFurniture({
            ...furniture,
            wheels:100
        })
    }
    
    return(
       <div>
           <h1>name of furniture{furniture.name}</h1>
           <h1>no of wheels{furniture.wheels}</h1>
           <h1>no of seat{furniture.seat}</h1>
           <h1>no of price{furniture.price}</h1>
           <button className="btn" onClick={changename}>Click</button>
       </div>
    )
}
export default Static;