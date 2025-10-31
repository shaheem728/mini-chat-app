const express = require("express");
const connectDB = require('./config/db')
require('dotenv').config()
const userRoutes = require('./routes/userRoutes')
const messageRoutes = require('./routes/messageRoutes')
const cors = require('cors');
const {app , server} = require('./socket/socket')

app.use(express.json());

app.use(cors({
  origin: process.env.CLIENT_URl 
}));
//Routes
app.use('/api/user',userRoutes);
app.use('/api/message',messageRoutes);

const PORT = process.env.PORT || 5000;

server.listen(PORT, async () => {
  await connectDB();
  console.log(`Server running on port ${PORT}`);
});
