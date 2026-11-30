import {Server} from "socket.io"
import http from "http";
import express from "express"


const app=express();
const server=http.createServer(app);

//used to store online users 
const usersSocketmap={};//userId:socketId

const io=new Server(server, {
    cors:["http://localhost:5173", "https://talk-a-tive-app-1.onrender.com"]
})//new instance for socket.io

export const getReceiverSocketId=(userId)=>{
    return usersSocketmap[userId];
}

// export function getReceiverSocketId()

io.on("connection", (socket)=>{//socket is the client //jb bhi connection bnega socket ki info milegi //connection event (when connection starts)
   console.log("A user connected", socket.id);
   const userId=socket.handshake.query.userId;
   const username=socket.handshake.query.username;
   if(userId){
        usersSocketmap[userId]=socket.id;
   }
   // Send only to this connected client
   socket.emit("welcome", `Welcome, ${username}!`);

  // Notify everyone else (except this client)
  socket.broadcast.emit("userJoined", `${username} joined the chat 🎉`);

  // Send to everyone
   io.emit("getOnlineUsers", Object.keys(usersSocketmap));
   
   socket.on("disconnect", ()=>{
    console.log("A user disconnected", socket.id);
    delete usersSocketmap[userId];
    io.emit("getOnlineUsers", Object.keys(usersSocketmap));
   })
})

export {io, app, server};

// app: An instance of the Express application.

// server: An HTTP server created using Express, required because Socket.IO binds to an HTTP server, not directly to Express.

// io: The Socket.IO server instance.

// cors: Specifies the client URL allowed to connect. Here, your frontend (probably React + Vite) is running on localhost:5173.


// there is a one way communicaton b/w server and the client only whene client send the req and server send the res and connection gets overwriteMiddlewareResult, server cannot send res without client's response

//websocket=>in this case client send a req with upgraded header and says to form a websocket connection (using upgrade header)
//server =>accepts and forms websocket conn. this connection dont close 
//now both can send message bidirectionally
//we can close a connection whenever we want 
//without web-socket connection ends after a single res-req
//websocket is a bidirectional communication protocol
//to implement it in nodejs we have socket.io library



