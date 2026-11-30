import Message from "../models/message.model.js";
import User from "../models/user.model.js";
import cloudinary from "../lib/cloudinary.js";
import { getReceiverSocketId } from "../lib/socket.js";
import { io } from "../lib/socket.js";

export const getUsersForSidebar=async (req, res)=>{
    try{
        const loggedInUserId=req.user._id;
        const filteredUsers =await User.find({_id: {$ne: loggedInUserId}}).select("-password");
        res.status(200).json(filteredUsers);
    }
    catch(error){
        console.error("Error in getUsersForSidebar: ", error.message);
        res.status(500).json({error: "Internal server error"});
    }
}

export const getMessages = async(req, res)=>{
    try{
        const myId=req.user._id;
        const { id:userToChatId} = req.params;
        // In an Express route, params refer to route parameters — dynamic placeholders in your URL path that you can access via:
        // req.params

        const messages=await Message.find({
            $or:[
                {senderId: myId, receiverId: userToChatId},
                {senderId: userToChatId, receiverId: myId},
            ]
        })
        res.status(200).json(messages);
    }
    catch{
        console.error("Error in getMesaages: ", error.message);
        res.status(500).json({error: "Internal server error"});
    }
}

export const sendMessage= async(req, res)=>{
    try{
        const senderId=req.user._id;
        const {id:receiverId}=req.params;

        const {text, image}=req.body;

        // if(image){
        //     console.log("Image received:", typeof imagePreview, imagePreview?.slice(0, 30)); 
        // }
        

        let imageUrl;
        if(image){
            //upload base64 image to cloudinary
            const uploadresponse=await cloudinary.uploader.upload(image);
            imageUrl=uploadresponse.secure_url;
        }
        const newMessage=new Message({
            senderId,
            receiverId,
            text,
            image:imageUrl,
        })

        await newMessage.save();

        res.status(201).json(newMessage);

        //realtime-socket
        const receiverSocketId=getReceiverSocketId(receiverId);
        //we only want to send in realtime if the receiver is online
        if(receiverSocketId){
            io.to(receiverSocketId).emit("newMessage", newMessage);
        }
    }
    catch(error){
        console.error("Error in sendMessage: ", error.message);
        res.status(500).json({error: "Internal server error"});
    }
}