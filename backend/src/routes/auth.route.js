import express from "express";
import { signup, login, logout, updateProfile, checkAuth, googleLogin } from "../controllers/auth.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";
const router= express.Router() 

router.post("/signup", signup)

router.post("/login", login)

router.post('/googleLogin', googleLogin);

router.post("/logout", logout)

router.put("/update-profile", protectRoute, updateProfile);

router.get("/check", protectRoute, checkAuth);//at any time we want to check the user details that has been logged in 
export default router;