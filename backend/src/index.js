import express from "express";
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import cors from "cors"
import  {connectDB} from './lib/db.js'

import authRoutes from './routes/auth.route.js'
import messageRoutes from './routes/message.route.js'
import { server, app, io } from "./lib/socket.js";

import path from "path";

dotenv.config();
// const app=express();//create express app


const PORT=process.env.PORT;
const __dirname= path.resolve();

app.use(express.json({ limit: '5mb' }));//allow to extract the json data from the body
app.use(express.urlencoded({ extended: true }));//We send URL-encoded data when we submit form data with the content type:
app.use(cookieParser());//allow us to parse the cookie 
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

//make dist folder our static asset
if (process.env.NODE_ENV === "production" || process.env.RENDER) {
    app.use(express.static(path.join(__dirname, "../frontend/dist")));

    app.get("*", (req, res)=>{
        res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
    })
}


server.listen(PORT, ()=>{
    console.log("server is running on port "+PORT);
    connectDB();
})

