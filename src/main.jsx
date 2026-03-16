// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {BrowserRouter} from "react-router-dom"
import App from './App'
// import Productpage from './Productpage'
// import Homepage from './Homepage'
// import Productinfo from './Productinfo'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
 <App/>
 

  </BrowserRouter>
)
