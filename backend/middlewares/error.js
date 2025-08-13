const ErrorHandler = require("../utils/errorHandler");

module.exports = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;//if we dont get the status code we will get internal status code 500

    //for development
    if(process.env.NODE_ENV === "development"){
        res.status(err.statusCode).json({
            success: false,
            message: err.message,
            stack: err.stack,
            error: err
        })
    }
    //for production
    if(process.env.NODE_ENV === "production"){
        let message = err.message;
        //let error = {...err};
        let error =new Error(message);

        if(err.name == "ValidationError"){//not mistake i forgot to run on "prod"
            message = Object.values(err.errors).map(value => value.message);
            //console.log(`\n\nit is MESSAGE ${message} \n\n`)
            err.statusCode = 400;
            error = new Error(message);
        }

        if(err.name == 'CastError'){
            message = `Resource not found: ${err.path}` ;
            err.statusCode = 400;
            error = new Error(message);
        }

        if(err.code == 11000){
            let message = `Duplicate ${Object.keys(err.keyValue)} error`
            err.statusCode = 400;
            error = new Error(message);
        }

        if(err.name == 'JSONWebTokenError'){
            let message = `JSON Web Token is Invalid. Try again...!`;
            err.statusCode = 400;
            error = new Error(message);
        }

        if(err.name == 'TokenExpiredError'){
            let message = `JSON Web Token is Expired. Try again...!`;
            err.statusCode = 400;
            error = new Error(message);
        }

        res.status(err.statusCode).json({
            success: false,
            message: error.message || 'Internal Server Error'
        })
    }
    
}