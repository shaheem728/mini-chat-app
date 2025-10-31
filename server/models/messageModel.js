const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
    text:{ type:String, trim:true, required:true },
    sender:{ type:mongoose.Schema.Types.ObjectId, ref:"User", required:true },
    ts: { type:Date, default:Date.now},
},{timestamps:true}
)

module.exports = mongoose.model('Message', messageSchema);