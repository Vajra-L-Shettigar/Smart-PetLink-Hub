const mongoose = require("mongoose");
const {Schema} = mongoose;

const petSchema = new Schema(
    {

        name: {
            type: String,
           
        },

        DOB: {
            type:Date,
           
        },

        breed:{
            type: String,
            
        },
        age: {
            type: String,
           
        },
        price:{
            type: String,
        },
        gender:{
            type: String,
        },
        description:{
            type:String,
        },
        image:{
            type:String,
        },
        adoptstatus:{
            type:String,
        },
        vaccination:{
            type:String,
        },
        date: {
            type: Date,
            default: Date.now,
        },
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'category',
        
        }
      

    }
)

module.exports = mongoose.model("pet",petSchema);
