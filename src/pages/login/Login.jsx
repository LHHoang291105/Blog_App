import { Link } from "react-router-dom"
import "./login.css"

const Login = () => {
  return (
    <div className="login">
      <span className="loginTile">Login</span>
      <form action="" className="loginForm">
        <label>Email</label>
        <input type="text" placeholder="Enter your email..." className="loginInput" />
        <label>Password</label>
        <input type="password" placeholder="Enter your password..." className="loginInput" />
        <button className="loginButton">Login</button>
      </form>
      <button className="loginRegisterButton"><Link className="link" to="/register">
              Register
            </Link></button>
      
    </div>
  )
}

export default Login