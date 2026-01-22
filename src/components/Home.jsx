import { Link , useLocation } from "react-router-dom"
import "./styles.css"
function Home(){
return(
        <>
       <div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/Contact">About</Link>
        <br></br>
      <h1>This is home page</h1>
      </div>
        
        </>
    )
}

export default Home