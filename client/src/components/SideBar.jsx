import { Users } from 'lucide-react'
import React, { useContext, useEffect, useState , useRef } from 'react'
import axiosInstance from '../utils/axios'
import { API_PATHS } from '../utils/apiPaths'
import io from "socket.io-client";
import { AuthContext } from "../context/AuthContext";
import { BASE_URL } from '../utils/apiPaths';

const SideBar = () => {
  const { authUser } = useContext(AuthContext);
  const [users,setUsers] = useState([])
  const [onlineUsers, setOnlineUsers] = useState([]);

  const socketRef = useRef(null);

  //Fetch users only once when component mounts
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await axiosInstance.get(API_PATHS.USER.USERS);
        setUsers(data);
      } catch (err) {
        console.error("Failed to fetch users:", err);
      }
    };
    fetchUsers();
  }, []);

  useEffect(() => {
    if (!authUser?._id) return;

    // Only connect socket once
    socketRef.current = io(BASE_URL, {
      query: { userId: authUser._id },
    });

    // Emit user online
    socketRef.current.emit("userOnline", authUser._id);

    // Listen for online users
    socketRef.current.on("onlineUsers", (data) => {
      setOnlineUsers(data);
    });

    // Cleanup on unmount
    return () => {
      socketRef.current.disconnect();
    };
  }, [authUser]);

  return (
     <div className="w-64 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900  p-6 hidden lg:block">
        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center space-x-2">
          <Users className="w-5 h-5 text-white" />
          <span className='text-white'>Users</span>
        </h3>
        <div className="space-y-2">
         {users
          .filter((u) => u._id !== authUser?._id)
          .map((user) => {
            const isOnline = onlineUsers.includes(user._id);
            return (
              <div key={user._id} className="flex items-center space-x-3 p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
                <span className="text-sm font-medium text-slate-700">{user.username}</span>
                 {isOnline && <div className="w-2 h-2 bg-green-500 rounded-full"></div>}
              </div>
              );
            })}
        </div>
      </div>
  )
}

export default SideBar
