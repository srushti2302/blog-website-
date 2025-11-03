import { Link } from 'react-router-dom'
import './login.css'

export default function Login() {
  return (
<div className="login">
      <span className="loginTitle">Login</span>
      <form className="loginForm">
        <label style={{fontSize:'20px'}}>Email</label>
        <input className="loginInput" type="text" placeholder="Enter your email..." />
        <label  style={{fontSize:'20px'}}>Password</label>
        <input className="loginInput" type="password" placeholder="Enter your password..." />
        <button className="loginButton">Login</button>
      </form>
        <button className="loginRegisterButton">
          <Link className="link" to={'/register'}>Register</Link>
          </button>
    </div>
  )
}
