const express = require('express');
const app = express();


app.use("/admin", (req, res,next) => {
    console.log("Admin route accessed");
    const token = "1234567890";
    const isAuthorized = token === "1234567890"; 
    if (!isAuthorized) {
         res.status(401).send("Unauthorized");
    }
    else{
        next();
    }
}),

app.get("/admin/getdata", (req, res,next) => {
    res.send("Data received successfully!");
}),

app.get("/admin/deletedata", (req, res,next) => {
    res.send("Data deleted successfully!");
}),






app.listen(7777, () => {
    console.log("Server is running on port 7777");
});