const mongoose = require("mongoose");
const {Schema} = mongoose;

const feedbackSchema = new Schema(
    {

        targetId: {
            type: mongoose.Schema.Types.ObjectId,
            ref:"user"
           
        },

        userId: {
           type: mongoose.Schema.Types.ObjectId,
            ref:"user"
           
        },
        subject:{
            type: String,
            
        },
        status:{
            type: String,
            
        },
        service: {
            type: String,
           
        },
        rating:{
            type: Number,
        },
        comment:{
            type: String,
        },
       
        date: {
            type: Date,
            default: Date.now,
        }
      

    }
)

module.exports = mongoose.model("feedback",feedbackSchema);
