import { Link , useLocation } from "react-router-dom"
import "./styles.css"

function About(){
    const location = useLocation();
    return(
        <>
        <div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/Contact">About</Link>
        <br></br>
        <h1>This is the About page</h1>
        </div>  
        <p>I am belongs to....{location.state?.course}</p>      
        </>
    )
}

export default About