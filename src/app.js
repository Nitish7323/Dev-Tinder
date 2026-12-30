const express = require('express');
const app = express();
const connectDB= require('./config/Databse')
const User = require('./models/user')


app.use(express.json());



app.post('/signup',async (req,res)=>{
    const user = new User (req.body);

   try{
     await user.save();
    res.send("User created successfully");
   }catch(err){
    res.status(400).send("Error creating user")
   }
});

app.get('/user',async(req,res)=>{

    try{
        const users = await User.find({});
        res.send(users);
    }catch(err){
        res.status(400).send("Error fetching users")
    }
})




connectDB().then(() => {
    console.log('Connected to MongoDB');
    app.listen(7777, () => {
    console.log("Server is running on port 7777");
});
}).catch((err) => {
    console.error('Database cannot be connected:', err);
});