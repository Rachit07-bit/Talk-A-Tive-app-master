import jwt from "jsonwebtoken"
import User from "../models/user.model.js"

export const protectRoute= async (req, res, next)=>{
    try{
        const token= req.cookies.xjwt
        if(!token){
            return res.status(401).json({meassage: "Unauthorized-No token provided"});
        }
        const decoded=jwt.verify(token, process.env.JWT_SECRET);
        //decoded contains all the field that we created at the time of generating
        if(!decoded){
            return res.status(401).json({meassage: "Unauthorized-token invalid"});
        }

        const user=await User.findById(decoded.userId).select("-password")

        if(!user){
            return res.status(404).json({meassage: "User not found"});
        }
        req.user=user
        next();
    }
    catch(error){
        console.log("Error in protectRoute middleware: ", error.message);
        return res.status(500).json({meassage: "Internal server error"});
    }
}
