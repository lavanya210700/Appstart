import "./App.css"
import { useState } from "react";
function List(){
     const [activeId, setActiveId] = useState();

  const users = [
    { id: 1, name: "Lavanya", details: "Frontend Developer" },
    { id: 2, name: "Raju", details: "Backend Developer" },
    { id: 3, name: "Navya", details: "UI Designer" }
  ];

  const handleClick = (id) => {
    setActiveId(activeId === id ? null : id);
  };
  const Liststyle={
     backgroundColor: "DodgerBlue",
     color:"white",
     cursor: "pointer"
     
  } 
    return(
        
         <div style={Liststyle}>
      {users.map((user) => (
        <div key={user.id}>
          
          <h3 onClick={() => handleClick(user.id)}>
            {user.name}
          </h3>

          {activeId === user.id && (
            <p>{user.details}</p>
          )}

        </div>
      ))}
    </div>

        
    )
}
export default List