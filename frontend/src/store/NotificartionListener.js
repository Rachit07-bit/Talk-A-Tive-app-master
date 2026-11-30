import { useEffect } from "react";
import { useAuthStore } from "./useAuthStore";
import toast from "react-hot-toast";

function NotificationListener() {
  const socket = useAuthStore((state) => state.socket); 

  useEffect(() => {
    if (!socket) return;

    socket.on("welcome", (msg) => {
        toast.success(msg);
    });

    socket.on("userJoined", (msg) => {
        toast(msg);
    });

    return () => {
      socket.off("welcome");
      socket.off("userJoined");
    };
  }, [socket]);

  return null; 
}

export default NotificationListener;
