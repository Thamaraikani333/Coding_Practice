import { useState } from "react"


function TextChange() {

    const [Text,setText]=useState("Hello Guest")
  return (
    <>
    <h1>{Text}</h1>
    <button  onClick={()=>setText("Welcome User")}>Change</button>
    </>
  )
}

export default TextChange
