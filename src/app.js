
const express = require('express');
const app = express();

const connectDB = require('./config/Databse');
const User = require('./models/user');
const { validateSignupData } = require('./utils/validation');
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');


app.use(express.json());
app.use(cookieParser());




app.post('/signup', async (req, res) => {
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

app.post('/login',async(req,res) =>{

    try { 
        const {emailId , password} = req.body;
        
        const user = await User.findOne({emailId:emailId});
        if(!user){
            throw new Error ("Email id is not found");
        }
       const isPasswordValid = await bcrypt.compare(password,user.password);

       if(isPasswordValid){
        const token = await jwt.sign({userId: user._id},"hello123");

        res.cookie("token",token);
        res.send("Sucessfully login");
       }else{
        throw new Error ("Password is incorrect");
       }
         
    
    } catch (err) {
        res.status(400).send("ERROR :"+ err.message);
    }

})

app.get('/profile',async(req,res) =>{
  try{  const cookies = req.cookies;
    const{ token } = cookies;

    const decoded = await jwt.verify(token,"hello123");

    const user = await User.findById(decoded.userId);
    if(!user){
        return res.status(404).send("User not found");
    }
    
  } catch(err){
    res.status(400).send("Error fetching profile: " + err.message);
  }
    res.send(user);
})


app.get('/user', async (req, res) => {
    try {
        const users = await User.find({});
        res.send(users);

    } catch (err) {
        res.status(400).send("Error fetching users: " + err.message);
    }
});


app.delete('/user/:id', async (req, res) => {
    try {
        const userId = req.params.id.trim();

        if (!mongoose.isValidObjectId(userId)) {
            return res.status(400).send("Invalid User ID");
        }

        const user = await User.findByIdAndDelete(userId);

        if (!user) {
            return res.status(404).send("User not found");
        }

        res.send("User deleted successfully");

    } catch (err) {
        res.status(400).send("Error deleting user: " + err.message);
    }
});


app.patch('/user/:userid', async (req, res) => {
    try {
        const userId = req.params.userid.trim();
        const updateData = req.body;

        if (!mongoose.isValidObjectId(userId)) {
            return res.status(400).send("Invalid User ID");
        }

        const AllowedUpdates = [
            'firstname',
            'lastname',
            'password',
            'age',
            'gender',
            'about',
            'skills'
        ];

        const isupdateAllowed = Object.keys(updateData)
            .every(update => AllowedUpdates.includes(update));

        if (!isupdateAllowed) {
            return res.status(400).send("Invalid updates");
        }

        if (updateData.skills && updateData.skills.length > 10) {
            return res.status(400).send("Skills cannot be more than 10");
        }

        // Hash password if it is being updated
        if (updateData.password) {
            updateData.password = await bcrypt.hash(updateData.password, 10);
        }

        const user = await User.findByIdAndUpdate(
            userId,
            updateData,
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).send("User not found");
        }

        res.send("User updated successfully");

    } catch (err) {
        res.status(400).send("Error updating user: " + err.message);
    }
});


connectDB()
    .then(() => {
        console.log('Connected to MongoDB');

        app.listen(7777, () => {
            console.log("Server is running on port 7777");
        });
    })
    .catch((err) => {
        console.error('Database cannot be connected:', err);
    });
