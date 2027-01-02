const express = require('express');
const profileRouter = express.Router();
const {userAuth} = require ('../middlewares/auth');
const User = require('../models/user');



profileRouter.get('/profile/view',userAuth,async(req,res) =>{
  try{  

    const user = req.user;
    res.send(user);

  } catch(err){
    res.status(400).send("Error fetching profile: " + err.message);
  }
});

profileRouter.get('/allprofile/view', async (req, res) => {
    try {
        const users = await User.find({});
        res.send(users);

    } catch (err) {
        res.status(400).send("Error fetching users: " + err.message);
    }
});

module.exports = profileRouter;