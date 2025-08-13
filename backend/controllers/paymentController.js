/* const catchAsyncError = require("../middlewares/catchAsyncError");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

exports.processPayment = catchAsyncError(async (req, res, next) => {
  console.log("request.body is ", req.body);
  const paymentIntent = await stripe.paymentIntent.create({
    amount: req.body.amount,
    currecy: "usd",
    description: "TEST PAYMENT",
    metaData: { integration_check: "access_payment" },
    shipping: req.body.shipping,
  });
  res.status(200).json({
    success: true,
    client_secret: paymentIntent.client_secret,
  });
});

exports.sendStripeApi = catchAsyncError(async (req, res, next) => {
  res.status(200).json({
    stripeApiKey: process.env.STRIPE_API_KEY,
  });
});
 */

const catchAsyncError = require("../middlewares/catchAsyncError");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

exports.processPayment = catchAsyncError(async (req, res, next) => {
  console.log("request.body is ", req.body);
  const paymentIntent = await stripe.paymentIntents.create({
    amount: req.body.amount, // Ensure `amount` is in smallest currency unit (e.g., cents for USD)
    currency: "usd",
    description: "TEST PAYMENT",
    metadata: { integration_check: "access_payment" },
    shipping: req.body.shipping, // Validate `req.body.shipping` structure
  });

  res.status(200).json({
    success: true,
    client_secret: paymentIntent.client_secret,
  });
});

exports.sendStripeApi = catchAsyncError(async (req, res, next) => {
  res.status(200).json({
    stripeApiKey: process.env.STRIPE_API_KEY, // Directly access environment variable
  });
});
