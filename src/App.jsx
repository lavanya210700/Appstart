import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Homepage from './Homepage'
import Productpage from './Productpage'
import Cartpage from './Cartpage'


function App() {
  
  return(
    
  <Routes>
    <Route path='/' element={<Homepage/>}></Route>
    <Route path='/productpage' element={<Productpage/>}></Route>
    <Route path='/cartpage' element={<Cartpage/>}></Route>
  </Routes>
  )

  }
export default App






















//   const [darkMode,setdarkMode]=useState()

//   function darkandwhiteModes(){
//     setdarkMode(!darkMode)

//   }

  
//   const stylyMode={
//     backgroundColor:darkMode?"black":"white",
//     color:darkMode?"white":"black",
//     padding:200,

//   }
 

//   return (

    
//     <div style={stylyMode}>
//       <h1> {darkMode?"This is drak mode":"This is light mode"}</h1>
//       <button  onClick={darkandwhiteModes}>{darkMode?" switch to light mode":" switch to drak mode"}</button>

//     </div>
    
   

   
      
    
//   )

