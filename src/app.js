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
});

app.delete('/user/:id',async(req,res)=>{
    const userId = req.body.userId;
    try{
        const user = await User.findByIdAndDelete(userId );
        res.send("User deleted successfully");
    }catch(err){
        res.status(400).send("Error deleting user");
    }
});

app.patch('/user/:userid', async (req,res)=>{
    const userId = req.params?.userid.trim();
    const updateData = req.body;
    try{
        const AllowedUpdates = ['firstname', 'lastname', 'password', 'age', 'gender', 'about', 'skills'];
        const isupdateAllowed = Object.keys(updateData).every((update) => AllowedUpdates.includes(update));
        if(!isupdateAllowed){
            return res.status(400).send("Invalid updates");
        }
        const user = await User.findByIdAndUpdate(userId, updateData, { runValidators: true });
        res.send("User updated successfully");
        if(data.sills,length > 10){
            res.status(400).send("Skills cannot be more than 10");
        }
    }catch(err){
        res.status(400).send("Error updating user: " + err.message);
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