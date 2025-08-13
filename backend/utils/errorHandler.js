class ErrorHandler extends Error{
    constructor(message, statusCode){
        super(message);//passing message to parent "Error"
        this.statusCode = statusCode;//setting global variable with local variable
        Error.captureStackTrace(this, this.constructor);//passing the error to capture the stack
    }
}

module.exports = ErrorHandler;