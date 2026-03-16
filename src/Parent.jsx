// import Child from "./Child"

import { useState } from "react"
import Child from "./Child";

function Parent () {
    // const [user,setUser]=useState(
    //     {
    //         name:"",
    //         email:"",
    //         city:""

    //     }
    // )
    // const handleInput=(e)=>{
    //     setUser({...user,[e.target.name]:e.target.value,})
    //     console.log();
        
    // }
    const data={name:"lavanya", city:"teanli", phone:"9866339596"}

    return(
        <>
       <h1>
        This is parent data
       </h1>
       <Child Userdata={data}></Child>
        </>
    )
}
export default Parent