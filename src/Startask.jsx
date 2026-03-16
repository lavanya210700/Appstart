import { useState } from "react"
import "./App.css"

function Startask() {
    const [rating,setRating]=useState()
   
    const stars=[1,2,3,4,5]
    
    return(
        <>
       <h1>Rating:</h1>
       {stars.map((star)=>(
        <span style={{
         cursor: "pointer",
         color : (star<=rating) ? "gold": "gray",
         fontSize:"20px"
        }} onClick={()=>setRating(star)}>★</span>
        
       ))}
       <h1>{rating}/5</h1>

       

       


        </>
    )
}
export default Startask