
import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import Sidebar from './Sidebar';
import Chat from './Chat';
import './Dashboard.css';

const Dashboard = () => {

  const [selectedUser, setSelectedUser] = useState(() => {
    const savedUser = localStorage.getItem("lastSelectedUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    console.log("Dashboard User ID:", userId);

    const newSocket = io("http://localhost:5000", {
      auth: { userId }
    });

    newSocket.on("connect", () => {
      console.log("Dashboard Socket Connected:", newSocket.id);
    });

    newSocket.on("connect_error", (error) => {
      console.log("Socket Error:", error.message);
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const handleSelectUser = (user) => {
    setSelectedUser(user);

    localStorage.setItem(
      'lastSelectedUser',
      JSON.stringify(user)
    );
  };

  return (
    <div className="dashboard">
      <Sidebar setSelectedUser={handleSelectUser} />
      <Chat selectedUser={selectedUser} socket={socket} />
    </div>
  );
};

export default Dashboard;
