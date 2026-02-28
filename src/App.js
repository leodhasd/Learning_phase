
import { useState } from 'react';
import './App.css';
import Dinamic from './Dinamic';
import Par from "./Par";
function App()
{
   const arrobj=[{id:158,name:"Parthi"},
    {id:173,name:"Rahul"},
    {id:165,name:"Pradeep"},
    {id:157,name:"Prakash"}
   ]
   const arr=[10,20,30,40]
  
  return(
    <div>
      <h1>parthi</h1>
      <Par test={arrobj} text={arr}/>
    </div>
  );
}
export default App;