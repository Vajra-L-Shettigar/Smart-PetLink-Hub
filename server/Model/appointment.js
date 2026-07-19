const mongoose = require("mongoose");
const {Schema} = mongoose;

const appointSchema = new Schema(
    {
        name:{
            type:String,

        },
          phone:{
            type:String,

        },
          address:{
            type:String,

        },
          breed:{
            type:String,

        },

         vetId: {
            type: mongoose.Schema.Types.ObjectId,
            ref:"user"
           
        },

        userId: {
           type: mongoose.Schema.Types.ObjectId,
            ref:"user"
           
        },

        status:{
            type: String,
            
        },
        reason: {
            type: String,
           
        },
         appointdate: {
            type: Date,
           
        },
        time:{
            type:String,
        },
       
        date: {
            type: Date,
            default: Date.now,
        }
      

    }
)

module.exports = mongoose.model("appointment",appointSchema);
