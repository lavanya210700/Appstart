import "./App.css"
function Like({likeCount,countLike,dislikeCount,countdisLike}){
    
    return(
        <>
        <button onClick={likeCount} 
        style={{backgroundColor:"green"}}
        >Like:{countLike}</button>
        <h1>Dislikes Count</h1>
        <button onClick={dislikeCount}
        style={{backgroundColor:"red"}}>Dislikes:{countdisLike}</button>
        
        
        
        </>
    )
}

    export default Like