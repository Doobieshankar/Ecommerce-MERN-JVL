const sendToken = (user, statusCode, res) => {
    //Creating JWT Token
    const token = user.getJwtToken();

    //setting cookies
    const options = {
        expires: new Date(Date.now() + (process.env.COOKIE_EXPIRES_TIME * 24 * 60 *60* 1000 )),//we are going to use time as a environmental variable
        httpOnly: true,//we need to use this cookie as a http request only not for js access
    }

    res.status(statusCode)
    .cookie('token', token, options)
    .json({
        success: true,
        token,
        user
    });
}

module.exports = sendToken;