const mongoose = require("mongoose");
const {Schema} = mongoose;

const patient_historySchema = new Schema(
    {

        appointmentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref:"appointment"
           
        },
        vetId: {
           type: mongoose.Schema.Types.ObjectId,
            ref:"user"  
        },
        diagnosis:{
            type:String,
        },
        prescription:{
            type:String,
        },
        followUp:{
            type:Date
        },
        notes:{
            type: String,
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

module.exports = mongoose.model("patient_history",patient_historySchema);
