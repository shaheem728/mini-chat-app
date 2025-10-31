export const BASE_URL = import.meta.env.VITE_BACKEND_URL

//utils/apiPaths.js
export const API_PATHS = {
    USER:{
        JOIN:"/api/user/join",// Join new users
        USERS:"/api/user",//Get All users
    },
    MESSAGE:{
        GET_MESSAGES:'/api/message', //Get All messages 
        CREATE_MESSAGE:"/api/message",//Create a new message
    },
   

}