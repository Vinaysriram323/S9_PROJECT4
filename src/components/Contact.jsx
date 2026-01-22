import { Link , useLocation} from "react-router-dom"
import "./styles.css"

function Contact() {
  const location = useLocation();
  return (
    <div>
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about" state={{course:"CSE"}}>About</Link>
        <Link to="/Contact">Contact</Link>
        <br></br>
      </div>
      <div class="main">
        <img src="Untitled Project.jpg" alt="Contact" style={{ width: "100%", height: "300px" }} />
        <div>
          <h3>Contact</h3>
          <p>Name: N.vinay sri ram</p>
          <p>ID: 250009oo65</p>
          <p>Program: B.tech</p>
          <p>Branch:CS&IT</p>
          <p>Email:vinay95@gmail.com</p>
          <p>Phone No:95189898908</p>
          <p>github: https://github.com/vinay-323</p>
        </div>
      </div>

    </div>
  )
}

export default Contact