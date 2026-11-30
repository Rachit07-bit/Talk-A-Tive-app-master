import React, { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Homepage/Home'
import Settings from './pages/Settingspage/Settings'
import Profile from './pages/Profilepage/Profile'
import SignUp from './pages/LandingPage/SignUp'
import SignInSide from './pages/LandingPage/SignInSide'
import Navbar from './components/Navbar'
import { useAuthStore } from './store/useAuthStore'
import { Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import './index.css'
import { useThemeStore } from './store/useThemeStore'

import {Loader} from "lucide-react"
import NotificationListener from './store/NotificartionListener'

function App() {

  const {authUser, checkAuth, isCheckingAuth, onlineUsers}=useAuthStore();

  const {theme}=useThemeStore();

  useEffect(()=>{
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    const socket = useAuthStore.getState().socket;
  
    if (!socket) return;
  
    // ✅ Listen for welcome message for this user
    socket.on("welcome", (message) => {
      alert(message); // or toast(message)
    });
  
    // ✅ Listen for userJoined notifications from others
    socket.on("userJoined", (message) => {
      console.log(message);
      // Or show toast/notification in UI
    });
  
    return () => {
      socket.off("welcome");
      socket.off("userJoined");
    };
  }, []);

  console.log(onlineUsers);

  if(isCheckingAuth && !authUser){
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-bars loading-lg text-secondary"></span>
        <p>Loading...</p>
      </div>
    );  
  }
// "dark",  "cupcake", "retro","halloween", "synthware", "black", "luxury", "dracula", "night", "coffee", "sunset"
  return (
    <div  data-theme={theme}>
      <NotificationListener/>
      <Navbar/>
      <Routes> 
        <Route path="/" element={authUser ? <Home/>: <Navigate to="/login"/>}/>
        <Route path="/signup" element={!authUser ? <SignUp/>: <Navigate to="/"/>}/>
        <Route path="/login" element={!authUser ? <SignInSide/>: <Navigate to="/" />}/> 
        <Route path="/settings" element={<Settings/>}/> 
        <Route path="/profile" element={authUser ? <Profile/>: <Navigate to="/login"/>}/> 
      </Routes>
      <Toaster/>
    </div>
  )
}

export default App