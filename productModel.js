const mongoose = require('mongoose')
const proSchema = new mongoose.Schema({
    Pname:{
        type:String,
        required:true
    },
      

  category: 
  { 
    type: String,
     required: true

   },

     brand: 
  { 
    type: String, 
    required: true

   },

    price:{
      type:Number,
       required: true
    },
    description:{
        type:String,
       required: true 
    },
  
    stock:{
      type:Number,
       required: true
    },
   
     color:{

      type:String,
      
       default:null
     
    },
    size:{

      type:String,
      
       default:null
     
    },
    material:{

      type:String,
   
       default:null
     
    },
      ingredient:{

      type:String,
       
       default:null
     
    },
      quantity:{

      type:String,
   
       default:null
     
    },
    badge:{

      type:String,

      
     
    },
     image:{

      type:String,
       required: true
      
     
    },
    createdAt:{
         type:Date,
       default:Date.now
    }

  
    
})
const pro = mongoose.model("pro",proSchema)
module.exports = pro