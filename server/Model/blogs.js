const mongoose = require("mongoose");
const {Schema} = mongoose;

const blogsSchema = new Schema(
    {

        title: {
            type: String,
           
        },

        userId: {
           type: mongoose.Schema.Types.ObjectId,
            ref:"user"
           
        },
        content:{
            type: String,
        },

        status:{
            type: String,
            
        },
        reason: {
            type: String,
           
        },
        image: {
            type: String,
           
        },
       
        date: {
            type: Date,
            default: Date.now,
        }
      

    }
)

module.exports = mongoose.model("blogs",blogsSchema);
