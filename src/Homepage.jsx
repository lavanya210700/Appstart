import {useNavigate} from "react-router-dom"
// import Aboutpage from "./Aboutpage"
// import Contactpage from "./Contactpage"
// import { Link } from "react-router-dom"

import { useState } from "react"
import "./App.css"

function Homepage(){
    
    const [username,setuserName]=useState("")
    const [password,setPassword]=useState("")
    const navigate=useNavigate()
    const handleLogin=()=>{
        navigate("/productpage")
       }

    const inputStyle={
        padding:"10px",
        borderRadius:"5px",
        border:"6px",
            }
    return(
        <>
        <div style={
            {
                backgroundColor:"gray",
                display: "flex",
                flexDirection: "column", 
                gap:"30px",
                padding:"70px",
                borderRadius:"5px",
                border:"6px"
            }
        }>
            <input  style={inputStyle} type="text" placeholder="User name" onChange={
                (e)=>setuserName(e.target.value)
            }></input>
            
            <input  style={inputStyle} type="text" placeholder="password" onChange={
                (e)=>setPassword(e.target.value)
            }></input>
            
            <button style={{
                borderRadius:"15px",
                backgroundColor:"green"
                
            }} onClick={handleLogin}>Login</button>

        </div>
        
        </>
        
    )
}
export default Homepage