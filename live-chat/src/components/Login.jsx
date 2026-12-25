import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import './Register.css';


const Login = () => {

  const navigate = useNavigate();

  const[email, setEmail]= useState("");
  const[password, setPassword] = useState("");
  const[message, setMessage] = useState("");

  const handleSubmit=async (e)=>{
      e.preventDefault();

      try{
        const response = await axios.post(
          
        "http://localhost:5000/api/users/login",
        
        {
          email,
          password
        }
      );
     console.log("Login Response:", response.data);

        localStorage.setItem("token", response.data.token);
        localStorage.setItem("userId", response.data.user.id);

        setMessage("Login Successful");

        navigate("/dashboard");
      }catch(error){
       
       setMessage(error.response?.data?.message || "Login Failed")
      }
   
  };

  return (
    <>
   
    <div className="register_container">
      <div className="register_left">
      <div className="brand">
        <img src="/public/LiveChat_logo.png" alt="logo" className="logo" />
      </div>
      <div className="brandtagline">Connect.Chat.Share</div>
      <div className="welcome_text">
        <h1 className="join_heading">Welcome Back!</h1>
        <p className="join_para1">Login to continue chatting with your friends!</p>
      </div>
      
      <div className="register_img">
        <img src="/public/chat_talk.png" alt="register" className="registerImg" />
      </div>
    </div>
    <div className ="register_right">
    <div className="register-form-wrapper">
      <h2 className="form-title">Create Account</h2>
      <p className="form-para">Be a part of LiveChat today!</p>
      <div className="purple-line"></div>

    <form onSubmit={handleSubmit}>
      
      <input type="email" className="email" placeholder="Enter email" value={email} autoComplete="email" 
      onChange={(e)=>setEmail(e.target.value)} required />

      <input type="password" className="password" placeholder="Enter password" value={password} autoComplete="current-password" 
      onChange={(e)=>setPassword(e.target.value)} required/>

      <button type="submit" className="registerbtn">Login</button>
    </form>
    <p>{message}</p>
     <div className="login-link">
    Already have an account?
    <a href="/register">Register</a>
   </div>
    </div>
    </div>
    </div>
    </>
  )
}

export default Login