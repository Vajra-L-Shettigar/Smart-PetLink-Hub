const mongoose = require("mongoose");
const {Schema} = mongoose;

const adopt_requestSchema = new Schema(
    {
        name:{
             type: String,
            
        },
         phone:{
             type: String,
            
        },
         address:{
             type: String,
            
        },

        petId: {
            type: mongoose.Schema.Types.ObjectId,
            ref:"pet"
           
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
       
        date: {
            type: Date,
            default: Date.now,
        }
      

    }
)

module.exports = mongoose.model("adopt_request",adopt_requestSchema);
