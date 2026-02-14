import "./Navbar.css"
import Frame10 from "../../assets/Frame 10.png"
import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <div className='nav-container'>
      <nav>
        <img src={Frame10} alt="" />
        <div className="middle">
            <a href="#home">Home</a>
            <a href="#featuredbillboards">featured billboards</a>
            <a href="#howitworks">How it works</a>
        </div>
        <div className="right">
          <Link to="/login"><button className="login">Login</button></Link>  
            <Link to="createaccount"><button className="create-account">Create account</button></Link>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
