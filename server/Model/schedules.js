const mongoose = require("mongoose");
const {Schema} = mongoose;

const scheduleSchema = new Schema(
    {

        vetId: {
            type: mongoose.Schema.Types.ObjectId,
            ref:"user"
           
        },

        availableDays: {
            type: String,
           
        },
        timeSlots: {
            type:String
        },

        status:{
            type: String,
            
        },
       
       
        date: {
            type: String,
            default: Date.now,
        }
      

    }
)

module.exports = mongoose.model("schedules",scheduleSchema);
