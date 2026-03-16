import "./App.css";

function Cardinfo ({children}){

    return(
     
        <div style={
           {
            border:"1px solid gray",
            borderRadius:"8px",
            padding:"16px",
            marginBottom:"18px"
        }
        }
        >{children}</div>
        

       
    )
}
export default Cardinfo