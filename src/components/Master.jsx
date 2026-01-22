import { Link , useLocation } from "react-router-dom"
import "./styles.css"

function Master(){
    const location = useLocation();
    return(
        <>
        <div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home">Home</Link>
        <Link to="/about" state={{course:"CSE"}}>About</Link>
        <Link to="/Contact">Contact</Link>
        <br></br>
        <h1>This is the main page u know!!!!</h1>
        </div> 
           
        </>
    )
}

export default Master