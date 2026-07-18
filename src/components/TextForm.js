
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

  const handelloClick=()=>
  {
    let newtext2=text.toLowerCase();
    setText(newtext2);
  }
  const handelclearClick=()=>
  {
    let clearedtext=" ";
    setText(clearedtext);
  }
  const handelreverseclick=()=>
  {
    let reversetext=text.split("").reverse().join("");
    setText(reversetext);
  }
  const handleRemoveSpaces = () => {
    let newText = text.replace(/\s+/g, " ").trim();
    setText(newText);
}
  const [text , setText]=useState("");
  return (
    <>
      <div className='container'> 
          <div className="mb-3">
            
              <h1>{props.title}</h1>
              <textarea className="form-control" onChange={(handleOnChange)} id="textform" rows="10" value={text}></textarea>
          </div>
          <button className='btn btn-primary mx-2' onClick={(handelupClick)}>
            Convert to UpperCase
            </button>
            <button className='btn btn-primary mx-2' onClick={(handelloClick)}>
            Convert to LowerCase
            </button>
            <button className='btn btn-primary mx-2' onClick={(handelclearClick)}>
            Clear Text
            </button>
            <button className='btn btn-primary mx-2' onClick={(handelreverseclick)}>
            Reverse Text
            </button>
            <button className='btn btn-primary mx-2' onClick={(handleRemoveSpaces)}>
           Remove white spaces
            </button>
            
      </div>
      <div className="container my-3">
        <h2>Your Text Summary is here</h2>
        <p>Words in your text:{text.split(" ").length} and characters in text:{text.length}</p>
        <p>
          {text.split(" ").length*0.08} Minutes read 
        </p>
        <h2>Preview</h2>
        <p>{text}</p>
      </div>
    </>
  )
}



