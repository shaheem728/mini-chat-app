const mongoose = require('mongoose')
require('dotenv').config()
const connectDB = async() =>{
  try{
   await mongoose.connect(process.env.MONGO_URl,{})
   console.log('MongoDB connected')
  }catch(err){
    console.log("Error connection to MongoDB",err);
    process.exit(1);
  }
}
module.exports = connectDB;