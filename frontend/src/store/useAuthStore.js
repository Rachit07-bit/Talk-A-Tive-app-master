import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import {io} from "socket.io-client"
import { flushKeyframeResolvers } from "framer-motion";

const BASE_URL= import.meta.env.MODE === "development"
? "http://localhost:5000"
: "https://talk-a-tive-app-1.onrender.com"

export const useAuthStore = create((set, get) => ({
  authUser: null,
  signin: true,
  isSigningUp: false,
  isLoggingIn: false,
  isUpdatingProfile: false,
  isCheckingAuth: true,
  onlineUsers:[],
  socket: null,

  setsignin: (signin)=>set({signin: signin}),

  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");
      
      set({ authUser: res.data });
      get().connectSocket();
      
    } catch (error) {
      console.log("Error in checkAuth", error);
      set({ authUser: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  signup: async (formData) => {
    set({ isSigningUp: true }); // ✅ fix here

    try {
      const res = await axiosInstance.post("/auth/signup", formData);
      toast.success("Account created successfully");

      // Instead of trusting res.data, call checkAuth
      await get().checkAuth(); 
    } catch (error) {
      console.log("Error in signup", error);
      set({ authUser: null });
      toast.error("Signup failed");
    } finally {
      set({ isSigningUp: false });
    }
  },

  login: async (formData) => {
    set({ isLoggingIn: true });
    try {
      const res = await axiosInstance.post("/auth/login", formData);
      toast.success("Login successful");
      await get().checkAuth(); 
    } 
    catch(error){
      console.log("Login error", error);
      toast.error("Invalid Credentials");
      set({ authUser: null });
    }
    finally {
      set({ isLoggingIn: false });
    }
  },

  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout");
      set({ authUser: null });
      get().disconnectSocket();
      toast.success("Logged out successfully");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Logout failed");
    }
  },

  updateProfile: async(profilePic)=>{
    set({isUpdatingProfile: true})
    try{
      const res=await axiosInstance.put('/auth/update-profile', profilePic);
      toast.success("Image uploaded");
      set({ authUser: res.data });
    }
    catch(error){
      toast.error(error?.response?.data?.message || "Image updation failed");
    }
    finally{
      set({isUpdatingProfile: false})
    }
  },

  connectSocket: ()=>{
    const {authUser}=get();
    if(!authUser || get().socket?.connected){
      return;
    }
    const socket=io(BASE_URL, {
      query: {userId: authUser._id, username: authUser.fullname}
    }
    );
    socket.connect();
    set({socket: socket})
    socket.on("getOnlineUsers", (userIds)=>{
      set({onlineUsers:userIds});
    })
  },

  disconnectSocket: () => {
    const socket = get().socket;
  
    if (socket?.connected) {
      socket.off("getOnlineUsers");
      socket.disconnect();
    }
    set({ socket: null, onlineUsers: [] });
  }

}));

//how to set onlineUsers

