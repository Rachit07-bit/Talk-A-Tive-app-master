import cloudinary from "../lib/cloudinary.js";
import { generatetoken } from "../lib/utils.js";
import User from "../models/user.model.js";
import bcrypt from 'bcryptjs';
import { OAuth2Client } from 'google-auth-library';
export const signup = async (req, res) => {
    const { fullname, email, password, profilePic } = req.body;
    try {
        if(!fullname || !email || !password){
            return res.status(400).json({message: "All fields are required"});
        }
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must contain at least 6 characters" });
        }

        const user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "Email already exists" });

        const salt = await bcrypt.genSalt(10); // ✅ fixed
        const hashpassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            fullname,
            email,
            password: hashpassword,
            profilePic: profilePic || undefined // optional
        });

        await newUser.save(); // ✅ save before sending response
        generatetoken(newUser._id, res); // ✅ set token cookie

        res.status(201).json({
            _id: newUser._id,
            fullname: newUser.fullname,
            email: newUser.email,
            profilePic: newUser.profilePic
        });
    } catch (error) {
        console.error("Error in signup controller:", error.message);
        res.status(500).json({ message: "Internal server error" }); // ✅ fixed
    }
};

export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const user = await User.findOne({ email }); // ✅ fixed
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        generatetoken(user._id, res); // ✅ sets token in cookie

        res.status(201).json({
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            profilePic: user.profilePic
        });
    } catch (error) {
        console.error("Error in login controller:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const googleLogin = async (req, res) => {
    const { token } = req.body;
  
    if (!token) {
      return res.status(400).json({ message: 'Google token not provided' });
    }
  
    try {
      // Step 1: Verify token
      const ticket = await client.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
  
      const payload = ticket.getPayload();
      const { email, name, picture } = payload;
  
      // Step 2: Check if user exists
      const user = await User.findOne({ email });
  
      if (!user) {
        return res.status(401).json({
          message: 'No account found with this Google email. Please sign up first.',
        });
      }
  
      // Step 3: Generate and send cookie token
      generatetoken(user._id, res);
  
      return res.status(200).json({
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
        profilePic: user.profilePic,
      });
    } catch (err) {
      console.error('Error verifying Google login:', err.message);
      return res.status(400).json({ message: 'Invalid Google token' });
    }
  };
  
export const logout = (req, res) => {
    try {
      res.clearCookie("xjwt", {
        httpOnly: true,
        sameSite: "Lax", // or "None" if using HTTPS and cross-site
        secure: process.env.NODE_ENV === "production", // must be true in production if using "None"
      });
  
      res.status(200).json({ message: "Logged out successfully" });
    } catch (error) {
      console.error("Error in logout controller:", error.message);
      res.status(500).json({ message: "Internal server error" });
    }
};




export const updateProfile=async (req, res)=>{
    try{
        const {profilePic}=req.body;
        const userId=req.user._id;//we have access of req.user as it has come after the protected route

        if(!profilePic){
            res.status(400).json({ message: "Profilepic is required" }); 
        }

        const uploadresponse= await cloudinary.uploader.upload(profilePic);

        const updatedUser=await User.findByIdAndUpdate(userId, {profilePic: uploadresponse.secure_url}, {new:true});//new=true gives the later updated user 

        res.status(200).json(updatedUser);

    }
    catch(error){
        console.error("Error in logout controller:", error.message);
        res.status(500).json({ message: "Internal server error" }); 
    }
}

export const checkAuth=(req, res)=>{
    try{
        if (!req.user) return res.status(401).json(null);
        res.status(200).json(req.user);
    }
    catch(error){
        console.error("Error in checkAuth controller:", error.message);
        res.status(500).json({ message: "Internal server error" }); 
    }
}