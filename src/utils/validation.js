
const validator = require('validator');

const validateSignupData = (req) => {
    const {
        firstname,
        lastname,
        emailId,
        password,
        gender,
        about
    } = req.body;

    if (!firstname || !lastname) {
        throw new Error("Firstname and Lastname are required");
    }

    if (!emailId || !validator.isEmail(emailId)) {
        throw new Error("Valid email is required");
    }

    if (!password || !validator.isStrongPassword(password)) {
        throw new Error(
            "Please enter a strong password with at least 8 characters, including uppercase, lowercase, number, and symbol"
        );
    }

    if (!gender) {
        throw new Error("Gender is required");
    }

    if (!about) {
        throw new Error("About is required");
    }
};

const validateEditProfileData = (req) =>{

    const allowedEditFields = ["firstname", "lastname", "age", "gender", "about", "skills"];

    const isEditAllowed = Object.keys(req.body).every((field) => allowedEditFields.includes(field));

    return isEditAllowed;

};
module.exports = { validateSignupData, validateEditProfileData };
