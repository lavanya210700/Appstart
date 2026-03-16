import "./App.css"
function ProductList({productList}){
    // const items={
    //     item1:"Burgar",
    //     item2:"Pizza"
    // }
    const cardStyle={
    border:"1px soild ",
    borderRadius:"8px",
    padding:"20px",
    textAlign:"center",
    width:"150px",

    
  }
//   console.log(productList);
  
    return(
        <>
        {productList.map((List)=>(
            <div key={List.id}
            style={{...cardStyle,
                 display:"flexbox",
                 gap:"5px",
                color:List.stock=="In stock"?"green":"red",
                backgroundColor:List.stock==="Out of stock"?"lightgray":"white"
            }

            }  >
         <h2>{List.name}</h2>
         <p>price:{List.price}</p>
         <p>{List.stock==="In stock"?"In stock":"Out of stock"}</p>



            </div>
        ))}
        
        
         
       
        </>
    )
}
export default ProductList