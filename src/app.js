const express = require('express');
const app = express();


app.post("/Data", (req, res,next) => {
    // res.send("Data received successfully!");
    next();
}),

app.post("/Data", (req, res,next) => {
    res.send("Data received successfully 2!");
    next();
}),

app.post("/Data", (req, res) => {
    res.send("Data received successfully 3!");
});




app.listen(7777, () => {
    console.log("Server is running on port 7777");
});