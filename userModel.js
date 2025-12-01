const mongoose = require('mongoose')
const comSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
        email:{
        type:String,
        required:true,
        unique:true
    },
      password:{
        type:String,
        required:true,
       
    },
      role:{
        type:String,
       required:true,
       default:"user"
    },
    Fname:{
      type:String
    },
     
    address:{
      type:String
    },
    phone:{

      type:String,
   
    }


  
    
})
const com = mongoose.model("com",comSchema)
module.exports = com