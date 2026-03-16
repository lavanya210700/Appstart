function State(){
    const count=0

    return(
        <>
        <h1>hiii{count}</h1>
        <button onClick={()=>count++}>
           Button click
        </button>

        </>
    )
}
export default State