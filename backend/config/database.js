const mongoose = require('mongoose');


const connectDatabase = () =>{
    mongoose.connect(process.env.DB_LOCAL_URI,{
        useNewUrlParser:true,
        useUnifiedTopology: true 
    }).then(con=>{
        console.log(`MongoDB is connected to host: ${con.connection.host}`);
    });
    //if we dont include catch() to handle it will crash our app totally so we need to add "" on server.js 
    //these errors are known as 'unhandled rejection error'
}
module.exports = connectDatabase;