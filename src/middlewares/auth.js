const jwt = require('jsonwebtoken');
const User = require ('../models/user')

const userAuth = async(req,res,next)=>{
    try{
        const {token} = req.cookies;
        if(!token){
            throw new Error("Invalid Token");
        }
        const decodedMessage = await jwt.verify(token,"hello123");

        const {userId} = decodedMessage;
        const user = await User.findById(userId);

        if(!user){
            throw new Error("User not found");
        }
        req.user = user;
        next();
    }catch(err){
        res.status(401).send("Error: " + err.message);
    }
}

module.exports = {userAuth};