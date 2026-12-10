import React ,{useState} from 'react'
import './MyUseStateEx.css'
export default function MyUseStateEx() {
    let [like,setLike] =useState("🤍");
    let handlelike=()=>{
      setLike(like==="🤍"?"❤️":"🤍");
    };
  return (
    <div className='container'>
         <div className='card'>
          <h1>React Like Button</h1>
          <h2>Show Some Love!</h2>
          <button onClick={handlelike}>{like}</button>
         </div>
    </div>
  )
}
