
const express = require('express');
const app = express();

const connectDB = require('./config/Databse');
const User = require('./models/user');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const {userAuth} = require ('./middlewares/auth');
const { validateEditProfileData } = require('./utils/validation');


app.use(express.json());
app.use(cookieParser());

const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');
const requestRoutes = require('./routes/request');


app.use('/', authRoutes);
app.use('/', profileRoutes);
app.use('/', requestRoutes);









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


app.patch('/profile/edit',userAuth,async (req, res) => {
    try {

        if (!validateEditProfileData(req)) {
            throw new Error("Invalid profile updates");
        }

        const loggedInUser = req.user;
        Object.keys(req.body).forEach((key) => {(loggedInUser[key] = req.body[key])});

        await loggedInUser.save();

        res.send("Profile updated successfully");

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
