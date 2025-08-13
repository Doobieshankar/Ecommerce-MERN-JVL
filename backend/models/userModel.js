const mongoose = require('mongoose');
const validator = require('validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

const userSchema = new mongoose.Schema({
    name : {
        type: String,
        required: [true, "Please enter name"]
    },
    email : {
        type: String,
        required: [true, "Please enter email"],
        unique: true,
        validate: [validator.isEmail,'Please enter valid email']//we are not going to write validate function we can use pre defined modules 'validator'
    },
    password: {
        type: String,
        required: [true, "Please enter Password"],
        maxLength: [6, 'Password cannot exceed 6 characters'],
        select: false//we are giving this to hide it from the outside world we can use select() to get this
    },
    avatar: {
        type: String
    },
    role: {
        type: String,
        default: 'user'
    },
    resetPasswordToken: String,
    resetPasswordTokenExpire: Date,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

userSchema.pre('save', async function (next){
    if(!this.isModified('password')){
        next();
    }
    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.getJwtToken = function(){
    return jwt.sign({id: this.id}, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_TIME
    });//here we are generating this token with the id of the user// now we need to decode this on authenticate
    //for accessing products from taking this decrypted value on cookies
}

userSchema.methods.isValidPassword = async function(enteredPassword){
    return bcrypt.compare(enteredPassword, this.password);//here we forget to return this
    //here we no longer need await before bcrypt
}

userSchema.methods.getResetToken = async function(){
    //Generate Token
    const token = crypto.randomBytes(20).toString("hex");
    //generate Hash and set to resetPasswordToken
    this.resetPasswordToken = crypto.createHash("sha256").update(token).digest('hex');
    //set token expire time
    this.resetPasswordTokenExpire = Date.now() + 30 * 60 * 1000;

    return token;
}

let model = mongoose.model('User', userSchema);

module.exports = model;