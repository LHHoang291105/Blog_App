import { Link } from "react-router-dom";
import "./register.css";

const Register = () => {
  return (
    <div className="register">
      <span className="registerTitle">Register</span>
      <form action="" className="registerForm">
        <label>Username</label>
        <input
          type="text"
          placeholder="Enter your username..."
          className="registerInput"
        />
        <label>Email</label>
        <input
          type="text"
          placeholder="Enter your email..."
          className="registerInput"
        />
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password..."
          className="registerInput"
        />
        <button className="registerButton">Register</button>
      </form>
      <button className="registerLoginButton"><Link className="link" to="/login">
              Login
            </Link></button>
    </div>
  );
};

export default Register;
