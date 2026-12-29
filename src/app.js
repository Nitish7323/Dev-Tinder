const express = require('express');
const app = express();
const { adminAuth } = require('./middlewares/auth');

app.use("/admin", adminAuth);



app.get("/admin/getdata", (req, res,next) => {
    res.send("Data received successfully!");
}),

app.get("/admin/deletedata", (req, res,next) => {
    res.send("Data deleted successfully!");
}),






app.listen(7777, () => {
    console.log("Server is running on port 7777");
});