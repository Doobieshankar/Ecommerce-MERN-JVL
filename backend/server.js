const app = require("./app");
//const path = require('path');//we need this for paths
const connectDatabase = require("./config/database");

connectDatabase();

const server = app.listen(process.env.PORT, () => {
  console.log(
    `Server listening to the port: ${process.env.PORT} in ${process.env.NODE_ENV}`
  );
});

process.on("unhandledRejection", (err) => {
  console.log(`Error: ${err.message}`);
  console.log("Shutting down the server due to unhandled rejection ");
  server.close(() => {
    process.exit(1);
  });
});

process.on("uncaughtException", (err) => {
  console.log(`Error: ${err.message}`);
  console.log(`Shutting down the server due to uncaughtException error`);
  server.close(() => {
    process.exit(1);
  });
});
//here we dont have mentioned 'a' inside this page so it will show some error
//console.log(a);
//we use the following function to handle uncaughtException
