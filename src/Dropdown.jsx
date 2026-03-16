
import "./App.css"
function Dropdown() {

  // function handleDropdown(event) {
  //   console.log(event.target.value);
  // }
  const stylingComponent=[
    {name:"laptop",price:500,isInStock:true},
    {name:"Mobile",price:200,isInStock:false},
    {name:"iPad",price:100,isInStock:true}
  ]
  const cardStyle={
    border:"1px soild ",
    borderRadius:"8px",
    padding:"15px",
    textAlign:"center",
    width:"150px"
    
  }

  
  

  return (
    <>
      <h2>Product List</h2>

      {/* Flex Container */}
      <div style={{ display: "flex" }}>
        {stylingComponent.map((product, index) => (
          <div
            key={index}
            style={{
              ...cardStyle,
              color:(product.isInStock)?"green":"red",
              backgroundColor: product.isInStock
                ? "white"
                : "lightgray"
            }}
          >
            <h3>{product.name}</h3>
            <p>Price: ${product.price}</p>
            <p>
              {product.isInStock ? "In Stock" : "Out of Stock"}
            </p>
          </div>
        ))}
      </div>
    </>






















/* //     <div>
//       <select onChange={handleDropdown}>
//         <option value="">Select</option>
//         <option value="React">React</option>
//         <option value="Spring">Spring</option>
//         <option value="Node">Node</option>
//       </select>
//     </div> */
  )
}

export default Dropdown;



