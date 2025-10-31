const User = require('../models/userModel');

// Register or Join a User
// POST /api/user/join
// Access: Public
const joinUser = async (req, res) => {
  try {
    const { username } = req.body;
    if (!username) {
      return res.status(400).json({ message: "Username is required" });
    }
    let user = await User.findOne({ username });
    if (user) {
      return res.status(200).json({
        message: "User already exists",
         _id: user._id,
        username: user.username
      });
    }
    user = await User.create({ username });
    return res.status(201).json({
      message: "User created successfully",
      _id: user._id,
      username: user.username
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

//Get All User
//GET /api/user
//Access: Public
const getUser = async (req, res) => {
  try {
    const users = await User.find().select('_id username socketId');
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



module.exports = { joinUser, getUser };
