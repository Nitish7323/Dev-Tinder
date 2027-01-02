const express = require('express');
const authrouter = express.Router();
const User = require('../models/user');
const { validateSignupData } = require('../utils/validation');
const bcrypt = require('bcrypt');

authrouter.post('/signup', async (req, res) => {
    try {
        validateSignupData(req);

        const { password,...otherDetails } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            ...otherDetails,
            password: hashedPassword
        });

        await user.save();

        res.status(201).send("User created successfully");

    } catch (err) {
        res.status(400).send("Error creating user: " + err.message);
    }
});

authrouter.post('/login',async(req,res) =>{

    try { 
        const {emailId , password} = req.body;
        
        const user = await User.findOne({emailId:emailId});
        if(!user){
            throw new Error ("Email id is not found");
        }
       const isPasswordValid = await user.validatePassword(password);

       if(isPasswordValid){
        const token = await user.getjwt();

        res.cookie("token",token);
        res.send("Sucessfully login");
       }else{
        throw new Error ("Password is incorrect");
       }
         
    
    } catch (err) {
        res.status(400).send("ERROR :"+ err.message);
    }

});

authrouter.post('/logout', async (req, res) => {
    try {
        res.clearCookie('token');
        res.send("Successfully logged out");
    } catch (err) {
        res.status(400).send("Error logging out: " + err.message);
    }
});

module.exports = authrouter;