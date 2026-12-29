const express = require('express');
const app = express();
const connectDB= require('./config/Databse')
const User = require('./models/user')




app.post('/signup',async (req,res)=>{
    const user = new User ({
        firstname: "Nitish",
        Lastname: "Kumar",
        emailId: "nitishkumar7323880@gmail.com",
        password: "123456",
        age: 22,
        gender: "Male"
    })

   try{
     await user.save();
    res.send("User created successfully");
   }catch(err){
    res.status(400).send("Error creating user")
   }
});





connectDB().then(() => {
    console.log('Connected to MongoDB');
    app.listen(7777, () => {
    console.log("Server is running on port 7777");
});
}).catch((err) => {
    console.error('Database cannot be connected:', err);
});