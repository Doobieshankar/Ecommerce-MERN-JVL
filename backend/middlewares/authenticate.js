const ErrorHandler = require("../utils/errorHandler");
const User = require('../models/userModel');
const catchAsyncError = require("./catchAsyncError");
const jwt = require('jsonwebtoken');

exports.isAuthenticatedUser = catchAsyncError( async (req, res, next) => {
    const { token } = req.cookies ; //now we need to fetch the data from cookies 
    // now we need to use cookieparser in app.js to get cookies from "req"
    if(!token){
        return next(new ErrorHandler('Login first to handle this resource', 401));//here resource means products route request
    }
    //decoding cookies values
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    //need to find user from the database using decoded.id 
    req.user = await User.findById(decoded.id);//setting user data on request
    next();// now we have created the middle ware we need to use it on "product.js"
});
//now we are going to granting access base on their roles to access the routes
//ie we are authorizing admins only to access the product Create, Delete and Update
exports.authorizeRoles = (...roles) => {// arbitary function receives n number fo values
    return (req, res, next) => {
        if(!roles.includes(req.user.role)){//here we are geeting roles from previously setted value on req.body while authourizing the user
            return next(new ErrorHandler(`Role ${req.user.role} is not allowed`,401));
        }
        next();
    }
}