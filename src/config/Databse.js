const mongoose = require('mongoose');
const connectDB = async () => { 
    await mongoose.connect("mongodb+srv://nitishkumar7323880_db_user:JfhTySstLpPadg37@cluster0.fohj5c4.mongodb.net/devTinder");
};

module.exports = connectDB;