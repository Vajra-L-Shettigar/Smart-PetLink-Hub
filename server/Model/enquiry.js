const mongoose = require("mongoose");
const {Schema} = mongoose;

const enquirySchema = new Schema(
    {

        name: {
            type: String,
           
        },

        userId: {
           type: mongoose.Schema.Types.ObjectId,
            ref:"user"
           
        },
        email:{
            type: String,
        },

        subject:{
            type: String,
            
        },
        message: {
            type: String,
           
        },
     
       
        date: {
            type: Date,
            default: Date.now,
        }
      

    }
)

module.exports = mongoose.model("enquiry",enquirySchema);
