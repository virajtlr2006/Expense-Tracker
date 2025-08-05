const mongoose = require("mongoose")
 const TransactionSchema = new mongoose.Schema({
    user_id:String,
    amount:String,
    type:String,
    category:String,
    date:Date,
    description:String
 })

 const Transaction = mongoose.model("Transaction",TransactionSchema)

 module.exports = Transaction