const adminAuth = (req, res,next) => {
    console.log("Admin route accessed");
    const token = "1234567890";
    const isAuthorized = token === "1234567890"; 
    if (!isAuthorized) {
         res.status(401).send("Unauthorized");
    }
    else{
        next();
    }
};

module.exports = { adminAuth };