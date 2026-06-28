
import React, {useState}from 'react'

export default function TextForm(props) {
  const handelupClick=()=>{
    let  newtext=text.toLocaleUpperCase();
    setText(newtext);
  }
  const handleOnChange=(event)=>
  {
    setText(event.target.value)
  }
  const [text , setText]=useState("Enter text here");
  return (
    <div>
        <div className="mb-3">
          
            <h1>{props.title}</h1>
            <textarea className="form-control" onChange={(handleOnChange)} id="textform" rows="10" value={text}></textarea>
        </div>
        <button className='btn btn-primary' onClick={(handelupClick)}>
          Convert to UpperCase
          </button>
    </div>
  )
}



