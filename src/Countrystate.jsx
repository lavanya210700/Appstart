import { useState } from "react"
import "./App.css"

function Countrystate(){


const [country,setCounty]=useState()
function handleCountry(e){
    setCounty(e.target.value);
    
}


const [states,setStates]=useState()
function handleState(e){
   setStates(e.target.value);
    
}

const [submit,setcountrySubmit]=useState()
function handleSubmit(e){
    setcountrySubmit(country)
}
const [submits,setstateSubmit]=useState()
function handleSubmits(e){
    setstateSubmit(states)
}
function handleBoth(){
    handleSubmit();
     handleSubmits();

}





    const DropdownBox={
         borderRadius:"20px",
         padding:"10px",
    }
    const Stylebutton={
         padding:"10px",
        cursor: 'pointer',
       
    

    }


    return(
        <>
        <select style={DropdownBox} onChange={handleCountry}>
            <option value="">Select Country</option>
            <option value="India">INDIA</option>
            <option value="USA">USA</option>
            <option value="UK">UK</option>
        </select>
        <select style={DropdownBox} onChange={handleState}>
            <option value="">Select State</option>
            <option value="Andhra Pradesh">Andhra Pradesh</option>
            <option value="New Jersey">New Jersey</option>
            <option value="Scotland">Scotland</option>
        </select>
        <br></br>
        <br></br>
        <button style={{Stylebutton}} onClick={handleBoth}>Submit</button>
        <h1>{submit}-{submits}</h1>
        
        


        </>
    )
}
export default Countrystate