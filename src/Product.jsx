import ProductList from "./ProductList";

function Product() {



  const products = [
    {id:1,name:"iPhone 15",price:"$3000",stock:"In stock" },
    {id:2,name:"Samsung S24",price:"$5000",stock:"In stock" },
    {id:3,name:"Redmi",price:"$2000",stock:"Out of stock"},
    {id:4,name:"Vivio",price:"$3000",stock:"In stock"},
    {id:5,name:"iphone",price:"$100000",stock:"Out of stock"}

  ];
  // const cardStyle={
  //   border:"1px soild ",
  //   borderRadius:"8px",
  //   padding:"15px",
  //   textAlign:"center",
  //   width:"150px"
    
  // }

  return (
    
      
      <ProductList productList={products}></ProductList>


    

     
   
  );
}











    
  // const product={
  // name:"Food Delivery App",
  // price:"popular items",
  // category:"Burger",
  // food:"pizza",
  // delivery:"2026 food Delivery",
  // copyright:"\u00A9"
  //   }
  
  

       {/* <h1>{product.name}</h1>
       <h3>{product.price}</h3>
       <p>{product.category}</p>
       <p>{product.food}</p>
       <p>{product.copyright} {product.delivery}</p> */}


       

export default Product


