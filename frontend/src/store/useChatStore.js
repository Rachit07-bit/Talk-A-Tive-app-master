import {create} from "zustand"
import toast from "react-hot-toast"
import { axiosInstance } from "../lib/axios"
import { useAuthStore } from "./useAuthStore";


export const useChatStore = create((set, get) => ({
    messages: [],
    users: [],
    selectedUser: null,
    isUsersLoading: false,
    isMessagesLoading: false,
    isSendingMessage:false,
  
    getUsers: async () => {
      set({ isUsersLoading: true });
      try {
        const res = await axiosInstance.get("/messages/users");
        set({ users: res.data });
      } catch (error) {
        toast.error(error.response.data.message);
      } finally {
        set({ isUsersLoading: false });
      }
    },
  
    getMessages: async (userId) => {
      set({ isMessagesLoading: true });
      try {
        const res = await axiosInstance.get(`/messages/chat/${userId}`);
        set({ messages: res.data });
      } catch (error) {
        toast.error(error.response.data.message);
      } finally {
        set({ isMessagesLoading: false });
      }
    },
    sendMessage: async (messageData) => {
    set({ isSendingMessage: true });
      const { selectedUser, messages } = get();
      try {
        const res = await axiosInstance.post(`/messages/send/${selectedUser._id}`, messageData);
        set({ messages: [...messages, res.data] }); 
      } catch (error) {
        toast.error(error?.response?.data?.message || "Failed to send message");
      }
      finally{
        set({ isSendingMessage: false});
      }
    },
  
    subscribeToMessages: () => {
      const { selectedUser } = get();
      if (!selectedUser) return;
      const socket = useAuthStore.getState().socket;

      socket.on("newMessage", (newMessage) => {
        //if we have a selected user but not the one who sent us the message 
        // then in that case we have to check if the selcted user is the one who sent the mesage otherwise the messages of the present selected user will get updated
          const isMessageSentFromSelectedUser = newMessage.senderId === selectedUser._id;
          if (!isMessageSentFromSelectedUser) return;
                    // The wrong message shows up in the wrong chat window temporarily, only in your frontend UI state.

          // But when you refresh the page or re-fetch from the DB, the correct chat history shows up — because the DB never stored it under the wrong chat.
        set({
          messages: [...get().messages, newMessage],
        });
      });
    },
    unsubscribeFromMessages: () => {
      const socket = useAuthStore.getState().socket;
      if (!socket) return; 
      socket.off("newMessage");
    },
    subscribeToOnlineUsers: () => {
      const socket = useAuthStore.getState().socket;
      if (!socket) return;
    
      socket.on("getOnlineUsers", (users) => {
        set({ onlineUsers: users });  // or however you store them
      });
    },
  
    setSelectedUser: (selectedUser) => set({ selectedUser }),
  }));