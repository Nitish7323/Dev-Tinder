const express = require('express');
const app = express();



app.get("/Data/:id/:name/:password", (req, res) => {
    console.log(req.params);
    res.send("{name: \"John Doe\", age: 30, city: \"New York\"}");
});

app.post("/Data", (req, res) => {
    res.send("Data received successfully!");
});

app.delete("/Data", (req, res) => {
    res.send("Data deleted successfully!");
});




app.listen(7777, () => {
    console.log("Server is running on port 7777");
});