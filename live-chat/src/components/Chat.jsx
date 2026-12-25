import { useState, useEffect } from "react";
import axios from "axios";

const Chat = ({ selectedUser, socket }) => {
  const currentUserId = localStorage.getItem("userId");

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);


  useEffect(() => {
    if (!selectedUser?._id) {
      setMessages([]);
      return;
    }

    const fetchMessages = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/chat/messages/${selectedUser._id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`
            }
          }
        );

        setMessages(
          response.data.data.map((msg) => ({
            text: msg.message,
            senderId: String(msg.sender)
          }))
        );

      } catch (error) {
        console.log("Fetch Messages Error:", error);
      }
    };

    fetchMessages();

  }, [selectedUser?._id]);


  useEffect(() => {
    if (!socket || !selectedUser?._id) return;

    const handleReceiveMessage = (data) => {
      console.log("Received Message:", data);

      if (String(data.senderId) === String(selectedUser._id)) {
        setMessages((prevMessages) => [
          ...prevMessages,
          {
            text: data.message,
            senderId: data.senderId
          }
        ]);
      }
    };

    socket.on("receiveMessage", handleReceiveMessage);

    return () => {
      socket.off("receiveMessage", handleReceiveMessage);
    };

  }, [socket, selectedUser?._id]);


  const handleSend = async () => {

    if (!socket || !selectedUser) return;

    if (message.trim() === "") return;

    if (!socket.connected) {
      console.log("Socket is not connected");
      return;
    }

    console.log("Current User:", currentUserId);
    console.log("Receiver ID:", selectedUser._id);
    console.log("Socket Connected:", socket.connected);

   socket.emit("sendMessage", {
    receiverId: selectedUser._id,
    message: message
});

    setMessages((prevMessages) => [
      ...prevMessages,
      {
        text: message.trim(),
        senderId: currentUserId
      }
    ]);

    setMessage("");
  };


  return (
    <>
      <div className="chat-container">

        <div className="chat-header">

          <div className="chat-item">
            <div className="chat-avatar">
              {selectedUser?.name?.charAt(0).toUpperCase()}
            </div>

            <div className="chat-info">
              <h4 className="Uname">{selectedUser?.name}</h4>

              <p className={`start-chating ${selectedUser?.isOnline ? "online" : "offline"}`}>
                {selectedUser?.isOnline ? "Online" : "Offline"}
              </p>
            </div>
          </div>

        </div>

        <div className="chat-message">

          {messages.map((msg, index) => (
            <div
              key={index}
              className={
                String(msg.senderId) === String(currentUserId)
                  ? "msg-row-send"
                  : "msg-row-received"
              }
            >
              <div className="msg-bubble">
                <p className="stxtmsg">{msg.text}</p>
              </div>
            </div>
          ))}

        </div>

        <div className="chat-input">

          <input
            type="text"
            placeholder="Type a message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button onClick={handleSend}>Send</button>

        </div>

      </div>
    </>
  );
};

export default Chat;
