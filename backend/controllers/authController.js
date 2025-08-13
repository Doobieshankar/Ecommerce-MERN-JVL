const catchAsyncError = require("../middlewares/catchAsyncError");
const User = require("../models/userModel");
const sendEmail = require("../utils/email");
const ErrorHandler = require("../utils/errorHandler");
const sendToken = require("../utils/jwt");
const crypto = require("crypto");

//Register User - api/v1/register
exports.registerUser = catchAsyncError(async (req, res, next) => {
  console.log(req.body);
  const { name, email, password } = req.body; //dont mistake for destructor {} -> ok || [] -> not ok
  /* let avatar;

  if (req.file) {
    avatar = `${req.protocol}://${req.host}/uploads/users/${req.file.originalname}`;

    console.log("its avatar", avatar);
  } */

  let avatar;

  let BASE_URL = process.env.BACKEND_URL;
  if (process.env.NODE_ENV === "production") {
    BASE_URL = `${req.protocol}://${req.get("host")}`;
  }

  if (req.file) {
    avatar = `${BASE_URL}/uploads/users/${req.file.originalname}`;
  }

  console.log("its avatar 2", avatar);

  const user = await User.create({
    name,
    email,
    password,
    avatar,
  });

  /* const token = user.getJwtToken();

    res.status(201).json({
        success: true,
        user,
        token
    }); */
  sendToken(user, 201, res); //instead of the above code we can use this function
});

//Fetching User Data to login - api/v1/login
exports.loginUser = catchAsyncError(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new ErrorHandler("Please Enter Email & Password", 400));
  }

  //finding the user from Database
  const user = await User.findOne({ email }).select("+password"); //here we are accessing password in this case only

  if (!user) {
    return next(new ErrorHandler("Invalid Email or Password", 401)); //giving 401 for unauthorized error status code
  }

  if (!(await user.isValidPassword(password))) {
    //we need to create a function named 'isValidPassword' in userModel
    return next(new ErrorHandler("Invalid Email or Password", 401));
  }

  sendToken(user, 201, res); //here we are going to write the same response 201
});

//user can logout any time - api/v1/logout
exports.logoutUser = (req, res, next) => {
  //if we set the cookie value as null it will remove the value from the thunder client / postman /browser
  //the above process is equivalent to the logged out...
  res
    .cookie("token", null, {
      expires: new Date(Date.now()),
      httpOnly: true,
    })
    .status(200)
    .json({
      success: true,
      message: "Logged Out",
    });
};

//forgot password - api/v1/password/forgot
exports.forgotPassword = catchAsyncError(async (req, res, next) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    return next(new ErrorHandler("User not found with this email", 404));
  }
  const resetToken = await user.getResetToken();
  await user.save({ validateBeforeSave: false });

  //create reset url
  const resetUrl = `${process.env.FRONTEND_URL}/password/reset/${resetToken}`;

  //the above variable represent the link -> http://127.0.0.1/api/v1/password/reset/{token}
  const message = `Your password reset uri is as follows \n\n${resetUrl} If you have not requested this email, then ignore it.`;

  try {
    sendEmail({
      email: user.email,
      subject: "fullyourcart Email Recovery",
      message,
    });

    res.status(200).json({
      success: true,
      message: `Email sent to ${user.email}`,
    });
  } catch (error) {
    user.resetPasswordToken = undefined;
    user.resetPasswordTokenExpire = undefined;
    await user.save({ validateBeforeSave: false });
    return next(new ErrorHandler(error.message, 500));
  }
});

// Reset Password - /api/v1/password/reset/:token
exports.resetPassword = catchAsyncError(async (req, res, next) => {
  const resetPasswordToken = crypto
    .createHash("sha256")
    .update(req.params.token)
    .digest("hex");

  const user = await User.findOne({
    resetPasswordToken,
    resetPasswordTokenExpire: {
      $gt: Date.now(),
    },
  });

  if (!user) {
    return next(new ErrorHandler("Password reset token is invalid or expired"));
  }

  if (req.body.password !== req.body.confirmPassword) {
    return next(new ErrorHandler("Password does not match Confirm password"));
  }
  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordTokenExpire = undefined;
  await user.save({ validateBeforeSave: false });
  sendToken(user, 201, res);
});

//Get User Profile - /api/v1/myprofile
exports.getUserProfile = catchAsyncError(async (req, res, next) => {
  //console.log("getting id : ",req.user.id);
  const user = await User.findById(req.user.id); //it will never get the password from database
  //console.log("yes getting user "+user);
  res.status(200).json({
    success: true,
    user,
  });
});

//Change Password - /api/v1/password/change
exports.changePassword = catchAsyncError(async (req, res, next) => {
  const user = await User.findById(req.user.id).select("+password"); //it will get the password too

  //check old password
  if (!(await user.isValidPassword(req.body.oldPassword))) {
    return next(new ErrorHandler("Old Password is Incorrect", 401));
  }

  //assigning new password
  user.password = req.body.password;
  await user.save();
  res.status(200).json({
    success: true,
  });
});

//Update Profile - /api/v1/update
exports.updateProfile = catchAsyncError(async (req, res, next) => {
  console.log("request body is ", req.body);
  console.log("request file is ", req.file);
  let newUserData = {
    name: req.body.name,
    email: req.body.email,
  };
  /*
let avatar;

  let BASE_URL = process.env.BACKEND_URL;
  if (process.env.NODE_ENV === "production") {
    BASE_URL = `${req.protocol}://${req.get("host")}`;
  }

  if (req.file) {
    avatar = `${BASE_URL}/uploads/users/${req.file.originalname}`;
  }
  */
  let avatar;
  let BASE_URL = process.env.BACKEND_URL;
  /* if (req.file) {
    avatar = `${req.protocol}://${req.host}/uploads/users/${req.file.originalname}`;
    newUserData = { ...newUserData, avatar };
  } */
  if (process.env.NODE_ENV === "production") {
    BASE_URL = `${req.protocol}://${req.get("host")}`;
  }

  if (req.file) {
    avatar = `${BASE_URL}/uploads/users/${req.file.originalname}`;
    newUserData = { ...newUserData, avatar };
  }

  console.log("update profile received data ", newUserData);

  const user = await User.findByIdAndUpdate(req.user.id, newUserData, {
    new: true,
    runValidators: true,
  });
  res.status(200).json({
    success: true,
    user,
  });
});

/* exports.updateProfile = catchAsyncError(async (req, res, next) => {
  console.log("Request body:", req.body);
  console.log("Uploaded file:", req.file);

  const newUserData = {
    name: req.body.name,
    email: req.body.email,
  };

  if (req.file) {
    newUserData.avatar = `${req.protocol}://${req.get("host")}/uploads/users/${
      req.file.filename
    }`;
  }

  const user = await User.findByIdAndUpdate(req.user.id, newUserData, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    user,
  });
}); */

//Admin: Get all users - api/v1/admin/users
exports.getAllUsers = catchAsyncError(async (req, res, next) => {
  const users = await User.find();
  res.status(200).json({
    success: true,
    users,
  });
});
//Admin: Get Specific User - api/v1/admin/user/:id
exports.getUser = catchAsyncError(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    return next(
      new ErrorHandler(`User Not Found with this Id ${req.params.id}`)
    );
  }
  res.status(200).json({
    success: true,
    user,
  });
});
//Admin: Update User - /api/v1/admin/user/:id
exports.updateUser = catchAsyncError(async (req, res, next) => {
  const newUserData = {
    name: req.body.name,
    email: req.body.email,
    role: req.body.role,
  };
  console.log(newUserData);

  const user = await User.findByIdAndUpdate(req.params.id, newUserData, {
    //here i forgot to give await
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    user,
  });
});
//Admin: Delete User - /api/v1/admin/user/:id
exports.deleteUser = catchAsyncError(async (req, res, next) => {
  const user = await User.findById(req.params.id); //here also i forgot to put await
  if (!user) {
    return next(
      new ErrorHandler(`User Not Found with this Id ${req.params.id}`)
    );
  }
  console.log(user);
  await user.deleteOne(); //"remove()" is not working so i used "deleteOne()"
  res.status(200).json({
    success: true,
  });
});

//
