const express = require("express");
const {
  getProducts,
  newProduct,
  getSingleProduct,
  updateProduct,
  deleteProduct,
  createReview,
  getReviews,
  deleteReview,
  getAdminProducts,
} = require("../controllers/productController");
const router = express.Router();
const {
  isAuthenticatedUser,
  authorizeRoles,
} = require("../middlewares/authenticate");
//using {} destructuring it will get only the function from the module not full module...

const multer = require("multer");
const path = require("path");

const fs = require("fs");

const upload = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      const uploadPath = path.join(__dirname, "..", "uploads/product");
      //console.log("it is our upload path : ", uploadPath);
      cb(null, uploadPath);
      //console.log("all fine");
    },
    filename: function (req, file, cb) {
      //console.log("it is requeted file ", req);
      //console.log("it is file ", file);
      cb(null, file.originalname);
    },
  }),
});

/* const upload = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, path.join(__dirname, "..", "/uploads/product"));
      console.log("image received");
    },
    filename: function (req, file, cb) {
      cb(null, file.originalname);
      console.log("files original name", file.originalname);
    },
  }),
}); */

//now we need to create a middleware "authenticator.js" for authenticating using cookies to access the following
//product routes

router.route("/products").get(getProducts); //getProducts will work after authentication passed//isAuthenticatedUser,
router
  .route("/product/:id")
  .get(getSingleProduct)
  .put(updateProduct)
  .delete(deleteProduct);
router
  .route("/review")
  .put(isAuthenticatedUser, createReview)
  .delete(deleteReview);

router.route("/reviews").get(getReviews);

//Admin routes
/* router
  .route("/admin/product/new")
  .post(
    isAuthenticatedUser,
    authorizeRoles("admin"),
    upload.array("image"),
    newProduct
  ); */

router.route("/admin/product/new").post(
  isAuthenticatedUser,
  authorizeRoles("admin"),
  upload.array("images"), // Accept multiple files under the "image" field
  newProduct
);

router
  .route("/admin/products")
  .get(isAuthenticatedUser, authorizeRoles("admin"), getAdminProducts);

//lets change this above route to /product/new  to /admin/product/new bcz it is admins route
module.exports = router;
