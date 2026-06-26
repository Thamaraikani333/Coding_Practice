import React from 'react'
import { useState } from 'react'


export const Date = () => {
    const [date,setDate]=useState("");

    const [currentDate,setcurrentDate] =useState(new Date())

    const[show,setShow]=useState('');
     
     function handleAge(){

        let value=date - currentDate;
        setShow(value)





     }
  return (
    <>
    <input type='date'
     value={date}
      onChange={(e)=>setDate(e.target.value)}/>
    <button onClick={handleAge}>Calculate</button>
    <h1>{show}</h1>
    </>
  )
}
