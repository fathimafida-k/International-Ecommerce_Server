const mongoose = require('mongoose')
const checkSchema = new mongoose.Schema({
    Fname:{
      type:String,
      required:true
    },
    country:{
       type:String,
      required:true  
    },
     
    address:{
      type:String,
        required:true
    },
    phone:{

      type:String,
        required:true
   
    },
     productName:{

      type:String,
        required:true
   
    },
     productID:{

      type:String,
        required:true
   
    },
    quant:{

      type:Number,
        required:true
   
    },
  
    total:{

      type:String,
        required:true
   
    },
    createdAt:{
         type:Date,
       default:Date.now
    },
    status:{
        type:String,
        default:"ordered"
    },
      pay:{
        type:String,
        required:true
    }

  
    
})
const check = mongoose.model("check",checkSchema)
module.exports = check