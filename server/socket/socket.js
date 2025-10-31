const { Server } = require("socket.io");
const http = require("http");
const express = require("express");
const User = require("../models/userModel");
require('dotenv').config()
const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URl,
    methods: ["GET", "POST"],
  },
});

// Store userId -> socketId mappings
const userSocketMap = {};

io.on("connection", async (socket) => {
  // Get userId from query
  const userId = socket.handshake.query.userId;
  if (userId && userId !== "undefined") {
    userSocketMap[userId] = socket.id;
    await User.findByIdAndUpdate(userId, { socketId: socket.id, lastSeen: Date.now() });
  }

  // Emit updated online users to all clients
  io.emit("onlineUsers", Object.keys(userSocketMap));

  //  Listen for "userOnline" event from client
  socket.on("userOnline", async (userId) => {
    console.log("userOnline event received for:", userId);

    if (userId && userId !== "undefined") {
      userSocketMap[userId] = socket.id;
      await User.findByIdAndUpdate(userId, { socketId: socket.id, lastSeen: Date.now() });

      // Broadcast updated list to all clients
      io.emit("onlineUsers", Object.keys(userSocketMap));
    }
  });

  //  Handle disconnection
  socket.on("disconnect", async () => {
    console.log("User disconnected:", socket.id);

    // Find which user disconnected
    const disconnectedUserId = Object.keys(userSocketMap).find(
      (key) => userSocketMap[key] === socket.id
    );

    if (disconnectedUserId) {
      delete userSocketMap[disconnectedUserId];
      await User.findByIdAndUpdate(disconnectedUserId, {
        socketId: null,
        lastSeen: Date.now(),
      });
    }

    // Notify clients again about online users
    io.emit("onlineUsers", Object.keys(userSocketMap));
  });
});

module.exports = { app, io, server };
