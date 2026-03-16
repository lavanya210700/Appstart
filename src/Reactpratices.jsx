import "./App.css"

function Reactpratices(){

    // function handleChange(event){
    //     console.log("U Clicked name is :",event.target.value);
        

    // }
    // const fruits=["apple","banana","grapes","mango"]
    // const menulist=[
    //     {id:1,item:"apple"},
    //     {id:2,item:"Mango"},
    //     {id:3,item:"jackfruit"}
    // ]
    const menuList = [
{id:1,name:"Vegetables",items: ["Onion","Carrot","Beans"] },
{id:2,name:"Fruits",items: ["Apple","Orange"] },
]
const handleVeg = (VegName)=>{
    console.log("Menu Clicked is :",VegName);
    

}
const handleItem=(VegName,itemName)=>{
    console.log(`"Menu :" ${VegName} |" Item :" ${itemName}`);
    
}

    return(
        <>
        
        {menuList.map((menu)=>(
             <div key={menu.id}>
                <button onClick={()=>handleVeg(menu.name)}>{menu.name}</button>

                <br></br>

          {menu.items.map((item)=> (
            <button onClick={()=>handleItem(menu.name,item)}>{item}</button>
        )

        
        )}      
            </div>
        )

        )}
        
        

       
        </>

























        
    //    <select onChange={handleChange}>
    //     <option value="">Select Name</option>
    //     <option value="lavanya">Lavanya</option>
    //     <option value="navya">Navya</option>
    //     <option value="raju">Raju</option>
    //     <option value="bhavanaa">Bhuvanaa</option>
    //    </select>
      
      /* <ul>
        {menulist.map((menu)=>{
           return(
            <>
            <h1>{menu.id}  {menu.item}</h1>
            </>
           )
        })}
      </ul> */
      


      
      
    




        
    )
    
        
    

}
export default Reactpratices
