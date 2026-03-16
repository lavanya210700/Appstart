import { useState } from "react"
import Like from "./Like"
import "./App.css"

function Count(){
    const[countlike,setcountLike]=useState(0)
    
    
    return(
        <div>
            <h1>count of likes</h1>
            <Like likeCount={handleLike} countLike={countlike} dislikeCount={handledisLike} countdisLike={countdis}></Like>
        </div>
        
        
    )
}
export default Count