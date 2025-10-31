import { useState, useContext, useEffect } from 'react';
import { Send, LogOut  } from 'lucide-react';
import SideBar from '../components/SideBar';
import { AuthContext } from '../context/AuthContext';
import axiosInstance from '../utils/axios';
import { API_PATHS } from '../utils/apiPaths';
import { toast } from 'react-toastify';
import { io } from 'socket.io-client';
import { BASE_URL } from '../utils/apiPaths';
import {  useNavigate } from 'react-router-dom'

const socket = io(BASE_URL)

const ChatScreen = () => {
  const navigate = useNavigate()
  const { authUser } = useContext(AuthContext);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  // Fetch old messages (from DB)
  const getMessage = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.MESSAGE.GET_MESSAGES);
      setMessages(response.data);
    } catch (error) {
      toast.error("Error fetching messages");
    }
  };

  useEffect(() => {
    getMessage();
  }, [messages.length == 0]);

  // Handle sending message
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    try {
      const response = await axiosInstance.post(API_PATHS.MESSAGE.CREATE_MESSAGE, {
        text: message.trim(),
        senderId: authUser?._id,
      });
      setMessage('');
    } catch (error) {
      toast.error("Error sending message");
    }
  };

  useEffect(() => {
  // Listen for new messages
  socket.on("newMessage", (msg) => {
    setMessages((prev) => [...prev, msg]);
  });

  return () => {
    socket.off("newMessage");
  };
  }, []);

 const handleLeave = () => {
  socket.disconnect();  
  navigate('/');         
};

  return (
    <div className="h-screen flex overflow-hidden">
      <SideBar />
      <div className="flex-1 flex flex-col">
        <div className="bg-white border-b border-slate-200 px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between ">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Chat Room</h2>
              <p className="text-sm text-slate-600">Connected as {authUser?.username}</p>
            </div>
            
              <button
              onClick={handleLeave}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-300 rounded-lg hover:bg-red-500/30 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Leave
            </button>
          </div>
        </div>

        <div className="flex-1 h-full overflow-y-auto p-6 space-y-4 bg-slate-100">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className={`flex ${msg.sender._id === authUser?._id ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-md ${
                  msg.sender._id === authUser?._id
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-slate-900 border border-slate-200'
                } rounded-2xl px-4 py-3 shadow-sm`}
              >
                {msg.sender._id !== authUser?._id && (
                  <p className="text-xs font-semibold text-slate-600 mb-1">
                    {msg.sender.username}
                  </p>
                )}
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <p className="text-xs mt-1 text-slate-500">
                  {new Date(msg.ts).toLocaleTimeString('en-IN', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border-t border-slate-200 px-6 py-4 shadow-lg">
          <form onSubmit={handleSendMessage} className="flex space-x-3">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-slate-900 placeholder-slate-400"
            />
            <button
              type="submit"
              disabled={!message.trim()}
              className="bg-blue-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-600 transition-colors shadow-md hover:shadow-lg disabled:opacity-50 flex items-center space-x-2"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatScreen;
