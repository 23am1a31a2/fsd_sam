import React,{useState} from 'react'
function buttonclick(){
    const[message,setMessage]=useState("click a button")
    return(
        <div>
        <h1>button click events</h1>
        </div>
    )
}
export default buttonclick