const express = require("express");
const app = express();
const errorMiddleware = require("./middlewares/error");
const cookieParser = require("cookie-parser");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.join(__dirname, "config/config.env") }); //here we need to give absolute path
//so we use __dirname to get ../full e-commerce/backend/
//now this error "server listening to the port undefined in undefined"//will be cleared

app.use(express.json()); //to read datas as json in this app
app.use(cookieParser()); //to make a cookie parser middleware
//app.use("/uploads", express.static(path.join(__dirname, "uploads")));

//app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const cors = require("cors");
app.use(
  cors({
    origin: "http://localhost:5173", // Your Vite frontend URL
  })
);

const products = require("./routes/product");
const auth = require("./routes/auth");
const order = require("./routes/order");
const payment = require("./routes/payment");

app.use("/api/v1/", products);
app.use("/api/v1/", auth); //
app.use("/api/v1/", order);
app.use("/api/v1/", payment);

app.use(errorMiddleware);

module.exports = app;
