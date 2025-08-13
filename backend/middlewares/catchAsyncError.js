/*
module.exports = func => (req, res, next) => {
    //we are going to receive a function as an argument in 'func'
    return Promise.resolve(func(req ,res ,next)).catch(next);
    //here promise is resolving some function and call the it with the req,res,next if there is an error accquired 
    //it will pass it next and next will pass it to the ErrorHandler.
}
*/
//in ES6 FORMAT single  line function 
module.exports = func => (req, res, next) => Promise.resolve(func(req ,res ,next)).catch(next);
