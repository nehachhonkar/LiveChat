const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const http = require('http') //end to end encrypt
const { Server } = require('socket.io');
const chatRoutes = require("./routes/chatRoutes");
const contactRoutes = require("./routes/contactRoutes");
const Message = require("./models/message");
require('dotenv').config();

const app = express();

const server = http.createServer(app);

const io = new Server(server,{
    cors:{
        origin : "http://localhost:5173",
        methods : ["GET", "POST"]
    }
})
const onlineUsers = new Map();

io.on("connection", (socket) => {

    const userId = socket.handshake.auth.userId;

    console.log("Socket Connected:", socket.id);
    console.log("Received User ID:", userId);

    if (!userId) {
        console.log("User ID missing!");
        return;
    }

    onlineUsers.set(userId, socket.id);

    console.log("Online Users:", [...onlineUsers.entries()]);

        socket.on("sendMessage", (data) => {
            console.log("Backend received:", data);

            const receiverSocketId = onlineUsers.get(String(data.receiverId));

            console.log("Receiver ID:", data.receiverId);
            console.log("Receiver Socket:", receiverSocketId);

            if (receiverSocketId) {
                io.to(receiverSocketId).emit("receiveMessage", {
                    senderId: String(userId),
                    message: data.message
                });

                console.log("Message delivered");
            } else {
                console.log("Receiver is offline");
            }
        });

    socket.on("disconnect", () => {
        console.log("User disconnected:", userId);

        if (onlineUsers.get(userId) === socket.id) {
            onlineUsers.delete(userId);
        }
    });

});

const userRoutes = require("./routes/userRoutes"); // userdata

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes)

app.use("/api/chat", chatRoutes);

app.use("/api/contact", contactRoutes);

app.get("/",(req, res)=>{
    res.send('Server Is Runing');
})


//mongodb connection
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB connect successfully");
})
.catch((error)=>{
    console.log("MongoDB connection error:", error);
})

const PORT = process.env.PORT || 5000;
server.listen(PORT, ()=>{
    console.log(`Server Runing On PORT ${PORT}`)
})