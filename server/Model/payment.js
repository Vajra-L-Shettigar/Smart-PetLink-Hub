const mongoose = require("mongoose");
const {Schema} = mongoose;

const PaymentSchema = new Schema(
    {

        userId: {
           type: mongoose.Schema.Types.ObjectId,
            ref:"user"
           
        },
        serviceType:{
            type: String,
        },
        amount:{
            type:String,
        },
        transactionId:{
            type: String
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

module.exports = mongoose.model("payment",PaymentSchema);
