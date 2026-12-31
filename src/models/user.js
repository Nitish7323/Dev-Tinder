 const mongoose = require('mongoose');
 const validator = require('validator');
 const useSchema = new mongoose.Schema({

    firstname: {
        type : String,
        required : true,
        minlength : 4,
        maxlength : 20,
    },
    lastname:  {
        type : String,
        required : true,
        minlength : 4,
        maxlength : 20,
    },
    emailId:{
        type: String,
        lowercase : true,
        required : true,
        unique : true,
        trim : true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error("Please enter a valid email");
            }
        }
    },
    password:{
        type: String,
        required : true,
        minlength : 6,
    },
    age : {
        type: Number,
        required : true,
        validate(value){
            if(value < 0){
                throw new Error("Age cannot be negative");
            }
        }
        
    },
    gender :{
        type: String,
        required : true,
        validate(value){
            if(value !== "male" && value !== "female" && value !== "other"){
                throw new Error("Gender must be male, female or other");
            }
        }
    },
    about : {
        type: String,
        required : true,
    },
    skills : {
        type: [String],
        required : true,
    },
 },
    {
        timestamps: true
    }

    );

 
 module.exports = mongoose.model("user",useSchema);