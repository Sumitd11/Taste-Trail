import {LOGO_URL} from "../utils/constants"
import {useState} from 'react'
import { useNavigate } from "react-router-dom"
import {Link, NavLink} from 'react-router-dom';

function Header(){

    // const logo = useNavigate();
    // const  Click = () =>{
    //     logo("/home")
    // }

    // const [login, setLogin] = useState("LogIn")
    return(
    <div className="header">
      <div className="logo-container">
       <img className="logo" src={LOGO_URL} alt="logo" />
      </div>
      <div className="nav-items">
        <ul>
          <li className="l"><Link  className="l" to="/home" >Home</Link></li>
          <li className="l"><Link className="l" to = "/about" >About</Link></li>
          <li className="l"><Link className="l"to="/contact">Contact</Link></li>
          <li className="l"><Link className="l"to ="/cart">Cart</Link></li>
          <li className="l"><NavLink className="l" style={({isActive}) => ({
    color: isActive ? "red" : "black"
  })} to= "/signin">SignIn</NavLink></li>
          <li className="l"><Link className="l" to= "/signup">SignUp</Link></li>
          {/* <li className="l"><Link  to= "/error">Error</Link></li> */}
          {/* <button className="loginbtn" onClick={()=>{login === "LogIn"? setLogin("LogOut"):setLogin("LogIn")}}>{login}</button> */}
        </ul>
      </div>
    </div>
    )
}
export default Header;