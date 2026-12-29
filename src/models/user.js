 const mongoose = require('mongoose');
 const useSchema = new mongoose.Schema({

    firstname: {
        type : String
    },
    Lastname:  {
        type : String
    },
    emailId:{
        type: String
    },
    password:{
        type: String
    },
    age : {
        type: Number
    },
    gender :{
        type: String
    }
 });

 
 module.exports = mongoose.model("user",useSchema);