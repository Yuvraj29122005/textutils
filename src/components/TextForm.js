import React, { useState } from 'react'



export default function TextForm(props) {
    const handleUpClick = () => {
        // console.log("Uppercase was clicked" + text);
        let newText = text.toUpperCase();
         setText(newText);
         //
        // setText("you have clicked on handle up click");
    }
const handleLowClick = () => {
        // console.log("Lowercase was clicked" + text);
        let newText = text.toLowerCase();
         setText(newText);
         //
        // setText("you have clicked on handle up click");
    }
     const handleOnChange = (event) => {
        // console.log("on change");
        setText(event.target.value);
    }
    const [text, setText] = useState('');

  return (
    <>
    <div className="container">
        <h1>{props.heading}</h1>
<div className="mb-3"><label for="myBox" class="form-label">Example textarea</label>
<textarea className="form-control" value={text} onChange={handleOnChange} id="myBox" rows="8"></textarea>
</div>
<button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert to upercase</button>

<button className="btn btn-primary mx-2" onClick={handleLowClick}>Convert to lowercase</button>

    </div>
<div className="container my-3">
    <h1>Your text summary</h1>
    <p>{text.split(" ").length} word and {text.length} characters</p>
    <p>{0.008 * text.split(" ").length} minutes read</p>
    <h2>Preview</h2>
    <p>{text}</p>
</div>
    </>
  )
}
