import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './Profile.css';


const Profile = () => {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editEmail, setEditEmail] = useState(false);
  const [message, setMessage] = useState("");

  const handleSave =async (e) => {
    e.preventDefault();
    try{
        const token = localStorage.getItem("token")

       if(!token){
        setMessage("please login first");
        return
       }

       const response =await axios.put(
        "http://localhost:5000/api/users/profile",
        {
            name,
            email
        },
        {
            headers :{
                Authorization: `Bearer ${token}`
            }
        }
       )
       setMessage(response.data.message)
       
    }catch(error){
       console.log("Profile update error:", error)

       setMessage(
        error.response?.data?.message || "something want wrong"
       )
    }
    


  };
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        
        if(!token){
          navigate("/");
          return;
        }
  
        const response = await axios.get(
          'http://localhost:5000/api/users/profile',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
  
        const user = response.data.user || response.data;
        setName(user.name);
        setEmail(user.email);
  
      } catch (error) {
        console.log("Profile Error:", error.response?.data || error.message);
      }
    };
  
    fetchProfile();
  }, [navigate]);
  

  return (
    <div className="account-container">

    
      <aside className="account-sidebar">

        <div className="back-dashboard"
          onClick={() => navigate("/dashboard")}>
           Dashboard
        </div>

        <nav className="account-nav">
          <div className="nav-item active">Profile</div>
         <div className="nav-item" onClick={() => navigate("/dashboard")}>Chats</div>
          <div className="nav-item">Password</div>
          <div className="nav-item">Notifications</div>
          <div className="nav-item">Settings</div>
          <div className="nav-item">Access tokens</div>
        </nav>

        <div className="sidebar-bottom">
          <p>Release notes</p>
          <p> Give feedback</p>
        </div>

      </aside>

      
      <main className="account-main">

        <header className="account-header">
          Your account
        </header>

        <section className="profile-section">

          <h2>Profile</h2>

          <div className="profile-avatar">
            {name.charAt(0).toUpperCase()}
            </div>

          <form onSubmit={handleSave}>

            <label>Your Name</label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Email</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={!editEmail}
              required
            />

            <button
              type="button"
              className="change-email"
              onClick={() => setEditEmail(!editEmail)}
            >
              {editEmail ? "Cancel" : "Change email"}
            </button>

            <button type="submit" className="save-btn">
              SAVE SETTINGS
            </button>

            <p className="success-message">{message}</p>

          </form>

          <p className="delete-account">
            Want to remove your account?
          </p>

        </section>

      </main>

    </div>
  );
};

export default Profile;
