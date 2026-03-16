
import { useEffect, useState} from "react"
import "./App.css"
import axios from "axios"
function Productinfo(){


useEffect(()=>{
    axios.get("https://fakestoreapi.com/products").then((response)=>{


    })
})

    return(
        <>
        

        </>
    )

}
export default Productinfo




















































































































// function Productinfo(){
//     const [products,setProduct]=useState([])
//     const [filterproduct,setFilterproduct]=useState([])
//     useEffect(()=>{
//        axios.get("https://fakestoreapi.com/products").then((response)=>{
//         setProduct(response.data);
//         setFilterproduct(response.data)
//        })
//        .catch((error)=>{console.log(error);
//        })},[])
//        const showAll=()=>{
//         setFilterproduct(products)
//        }
//        const filterCategory=(category)=>{
//         const filtered=products.filter(
//            (product)=>product.category===category
//         )
//         setFilterproduct(filtered)
//        }
//     return(
//         <>
//         <h1>Category Filter</h1>
 
//             <button onClick={showAll}>All</button>
//             <button onClick={()=>{filterCategory("men's clothing")}}>Men's Clothing</button>
//             <button onClick={()=>{filterCategory("jewelery")}}>Jewelery</button>
//             <button onClick={()=>{filterCategory("electronics")}}>electronics</button>
//             <button onClick={()=>{filterCategory("women's clothing")}}>Women's Clothing</button>

//        {filterproduct.map((product)=>(
//         <div key={product.id}>
//             <h1>{product.title}</h1>
//             <p>{product.price}</p>
//             <p>{product.category}</p>

//         </div>
//        ))}
       

        
//         </>
//     )
// }

// export default Productinfo