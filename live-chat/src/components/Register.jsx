import { useState } from "react"
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import "./Register.css";


const Register = () => {

  const navigate = useNavigate();

  const[name, setName] = useState("");
  const[email, setEmail] = useState("");
  const[password, setPassword] = useState("");

  const handleSubmit= async (e)=>{
    e.preventDefault();

   if (name.trim().length < 2) {
  alert("Name is required");
  return;
  }

  if(!email.includes('@')){
    alert('Valid email is required');
    return;
  }

  if(password.length < 8){
    alert("Valid password length");
    return;
  }
  
    const userData ={
      name,
      email,
      password
    };

    try{
      const response = await axios.post(
        'http://localhost:5000/api/users/register',
        userData
      )
      alert(response.data.message);

      setName(""); // after submit clear form
      setEmail("");
      setPassword("");

      navigate("/login");

    }catch (error) {
    console.log("Registration error:", error);
    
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
        <h1 className="join_heading">Join Our Chat Community</h1>
        <p className="join_para">Chat with friends, share ideas and stay connected always!</p>
      </div>
      
      <div className="register_img">
        <img src="/public/bg_img.png" alt="register" className="registerImg" />
      </div>
    </div>

    <div className ="register_right">
    <div className="register-form-wrapper">
      <h2 className="form-title">Create Account</h2>
      <p className="form-para">Be a part of LiveChat today!</p>
      <div className="purple-line"></div>

   <form onSubmit={handleSubmit}>
    
    <input type="text" className="name" value={name}  onChange={(e)=>setName(e.target.value)} placeholder="Enter name" 
     minLength={2} maxLength={50} autoComplete="name" required/><br/>

    <input type="email" className="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Enter email"
    autoComplete="email"required /><br/>

    <input type="password" className="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Enter password"
     autoComplete="new-password" minLength={8} pattern="(?=.*\d)(?=.*[A-Za-z]).{8,}" required/><br/>

    <button type="submit" className="registerbtn">Register</button>
   </form>
  
   <div className="login-link">
    Already have an account?
    <a href="/login">Login</a>
   </div>
   </div>
   </div>
   </div>
   </>
  )
}

export default Register