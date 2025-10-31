const Message = require('../models/messageModel');
const { io } = require('../socket/socket'); // import socket instance

// Create a new message 
// POST /api/message
// Access: Public
const createMessage = async (req, res) => {
  const { text, senderId } = req.body;
  try {
    // Save message to DB
    const msg = await Message.create({ text, sender: senderId });
    const populatedMsg = await msg.populate("sender", "username");
    //Emit message to all connected clients
    io.emit("newMessage", populatedMsg);
    res.status(201).json(populatedMsg);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get All Messages
// GET /api/message
// Access: Public
const getMessage = async (req, res) => {
  try {
    const messages = await Message.find()
      .populate("sender", "username")
      .sort({ createdAt: 1 });
    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createMessage, getMessage };
