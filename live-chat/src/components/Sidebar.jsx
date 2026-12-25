
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Allusers from './Allusers';
import './Dashboard.css';

const Sidebar = ({ setSelectedUser }) => {
  const navigate = useNavigate();

  const [showNewChat, setShowNewChat] = useState(false);
  const [user, setUser] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');

        const response = await axios.get(
          'http://localhost:5000/api/users/profile',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setUser(response.data.user || response.data);

      } catch (error) {
        console.log(
          "Profile Error:",
          error.response?.data || error.message
        );
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="sidebar">

      <div className="sideheader">
        <img
          src="/chat_logo.png"
          alt="logo"
          className="chat-logo"
        />
      </div>

      <div
        className="user-profile"
        onClick={() => navigate('/profile', { state: { user } })}
      >
        <div className="profile-avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>

        <h2 className="my-pro">
          {user?.name}
        </h2>

        <p className="status">
          {user?.email}
        </p>
      </div>

      <div className="chat-list-header">
        <h3>Chats</h3>

        <button
          className="new-chat-btn"
          onClick={() => setShowNewChat(!showNewChat)}
        >
          +
        </button>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search chats..." value={search} onChange={(e)=>setSearch(e.target.value)}
        />
      </div>

      <div className="users-list">
        {showNewChat ? (
          <Allusers
            setSelectedUser={setSelectedUser}
            setShowNewChat={setShowNewChat}
          />
        ) : (
          <p className="empty-chats">
            Your recent chats will appear here.
          </p>
        )}
      </div>

    </div>
  );
};

export default Sidebar;
