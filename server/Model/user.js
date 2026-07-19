const mongoose = require("mongoose");
const {Schema} = mongoose;

const userSchema = new Schema(
    {

        name: {
            type: String,
        },

        phone: {
            type:String,
        },

        email:{
            type: String,
            required: true,
        },
        password: {
            type: String,
            required: true,
        },
        role:{
            type: String,
        },
       status: {
  type: String,
  enum: ['accept', 'reject', 'pending'],
  default: 'pending'
}
,

image:{
    type:String,
},
about:{
    type: String,
}, 
YoE:{
    type:String
},
  location: {
    type: String,
  },

  latitude: {
    type: Number,
  },

  longitude: {
    type: Number,
  },
          date: {
            type: Date,
            default: Date.now,
        }
      

    }
)

module.exports = mongoose.model("user",userSchema);
