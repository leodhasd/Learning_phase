 import React, { useState } from "react";
//import './Props.css'

function Par(props){
    console.log(props.test);
    console.log(props.text);
    return(
        <div className="main">
        <div>
           <h1>props</h1>
           <button className="btn">Click</button>
        </div>
        </div>
    );
}
export default Par