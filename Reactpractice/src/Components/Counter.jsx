import { useState } from "react"

function Counter() {

    const [count,Setcount] = useState(0)
  return (
    <>
        <h1>{count}</h1>
        <button onClick={()=>Setcount(count+1)}>Increment</button>
        <button onClick={()=>Setcount(count-1)}>Decrement</button>
        <button onClick={()=>Setcount(0)}>Reset</button>
    </>
  )
}

export default Counter