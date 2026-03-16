import axios from "axios"
import { useEffect, useState } from "react"
import "./App.css"
import "./Productpage.css"
import { useNavigate } from "react-router-dom"

function Productpage(){
const [productlist,setproductList]=useState([""])
const[filterproducts,setfilterproductList]=useState([""])
const [cartvalue,setcartValue]=useState(0)
const[message,setMessage]=useState("")
const[cartitems,setcartItems]=useState([])
const navigatecart=useNavigate()

const handlecart=(product)=>{
    setcartValue(cartvalue + 1)
    setcartItems([...cartitems,product])
     }
    const handleMessage=()=>{
        setMessage("Added to Cart")
        setTimeout(()=>{
            setMessage("")

        },2000)
    }
    const handlegotoCart=()=>{
        navigatecart("/cartpage",{state:cartitems})

    }
    const handlecartM=(product)=>{
        handlecart(product);
        handleMessage();
       

    }

    useEffect(()=>{
        axios.get("https://fakestoreapi.com/products").then((response)=>{
            setproductList(response.data)
            setfilterproductList(response.data)
        })
       .catch((error)=>{
        console.log(error,"Something wrong");
        
       })
    },[])
    const Allproducts=(()=>{
        setfilterproductList(productlist)
    })
    const filterCategory=((category)=>{
        const filtered=productlist.filter((product)=>product.category===category)
         {setfilterproductList(filtered)}
        
    })
    
   
    return(
        <>

        <div className="navbar">
        <div className="nav-left">
        <button onClick={Allproducts}>All Products</button>
        <button onClick={()=>filterCategory("men's clothing")}>Men's Clothing </button>
        <button onClick={()=>filterCategory("jewelery")}>Jewelery</button>
        <button onClick={()=>filterCategory("electronics")}>Electronics</button>
        <button onClick={()=>filterCategory("women's clothing")}>Women's Clothing</button>
        </div>
         <button className="cart" onClick={handlegotoCart}><span>🛒</span>Go to cart:{cartvalue}</button>
        </div>
       
        
        <div  className="product-container">
        {filterproducts.map((product)=>
        (
                    <div className="card">
                    <img src={product.image} alt={product.title} />
                    <h4>{product.title}</h4>
                    <p>{product.category}</p>
                    <h5>{product.rating?.rate}⭐({product.rating?.count})</h5>
                    
                    <h2>price:Rs.{product.price*75}</h2>
                   
                    <br></br>
                    <button onClick={()=>handlecartM(product)} style={
                        {
                            backgroundColor:"yellow"
                        }
                   }>Add to Cart</button>
                   {message &&<div className="drop-message">{message}</div>}
                  
                  
                  
                    </div>
                    
                    

            )
           
        )}
        </div>


        </>
    )

    }

    

export default Productpage