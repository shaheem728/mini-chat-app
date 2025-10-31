import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import { API_PATHS } from '../utils/apiPaths';
import {  useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext';
import axiosInstance from '../utils/axios';

const JoinScreen = () => {
  const [username, setUserName] = useState('');
  const navigate = useNavigate()
  const {setAuthUser} = useAuth();
  const handleSubmit = async(e) => {
    e.preventDefault();

    const trimmedName = username.trim();

    if (!trimmedName) {
      toast.error('Please enter a display name');
      return;
    }

    if (trimmedName.length < 2) {
      toast.error('Display name must be at least 2 characters');
      return;
    }

    if (trimmedName.length > 20) {
      toast.error('Display name must be less than 20 characters');
      return;
    }

       //Login Api Call
      try {
        const response = await axiosInstance.post(API_PATHS.USER.JOIN,{
          username
        })
        const data = response.data
        if(data){
          localStorage.setItem('user', JSON.stringify(data))
          setAuthUser(data)
          toast.success("Successfully join")
          navigate('/chat')
        }
      }catch(error){
       if(error.response && error.response.data.message){
        toast.error(error.response.data.message)
       }else{
         toast.error("Something went wrong . please try again")
       }
      }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
          <div className="flex items-center justify-center mb-8">
            <div className="bg-linear-to-br from-blue-500 to-cyan-500 p-4 rounded-full">
              <MessageCircle className="w-12 h-12 text-white" />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-white text-center mb-2">
            Welcome to Chat
          </h1>
          <p className="text-slate-300 text-center mb-8">
            Enter your display name to join the conversation
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUserName(e.target.value);
                }}
                placeholder="Your display name"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                maxLength={20}
                autoFocus
              />
            </div>

            <button
              type="submit"
              className="w-full bg-linear-to-r from-blue-500 to-cyan-500 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-cyan-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900 transform transition-all active:scale-95"
            >
              Join Chat
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default JoinScreen