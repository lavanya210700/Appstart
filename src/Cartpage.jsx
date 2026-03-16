import { useLocation } from "react-router-dom"
import { useState } from "react"

function Cartpage(){
   
    const [count,setCount]=useState(1)
    const inc=()=>{
        setCount(count+1)
    }
    const dec=()=>{
        setCount(count-1)
    }
    const location=useLocation()
    const cartitems=location.state || []
    const totalcost=()=>{

    }
        
    
    return(
        <>
        <h1>Your  cart items</h1>
        {cartitems.map((item)=>{
            return(
                <div key={item.id} style={
                    {
                         width: "200px",
                         backgroundColor:" rgb(192, 192, 194)",
                         borderRadius:"10px",
                         padding:"15px",
                         textAlign :"center",
                         boxShadow :"0 4px 8px rgba(0, 0, 0, 0.1)",
                         display:"flex",
                         flexWrap:"wrap",
                         flexDirection:"row",
                         gap:"20px"
 
  

                    }
                }>
                <img src={item.image} width="80%"/>
                <h4>{item.title}</h4>
                <h2>{item.price*75}</h2>
                
                <div>
                    <button onClick={dec}>-</button>
                    <span>{count}</span>
                    <button onClick={inc}>+</button>
                </div>
                
                <p>↩️📦 14 days return vaild</p>
                
            </div>
           
            )

        })}
        <div>
        <h1>Total Amount=</h1>
       </div>
        
       
       
        
        </>
    )
}
export default Cartpage