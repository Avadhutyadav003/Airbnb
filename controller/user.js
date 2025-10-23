const User = require("../models/user")
module.exports.renderSignup = (req,res)=>{
    res.render("users/signup")
}

module.exports.signup = async(req,res)=>{
    try {
        let{username,email,password}= req.body;
   const newUser= new User({email,username});
   const registerUser= await User.register(newUser,password)
   req.login(registerUser,(err)=>{
    if(err){
        return next(err);
    }
     req.flash("success","Welcome to the Airbnb");
   res.redirect("/listing");
   })} catch (error) {
        req.flash("error",error.message);
        res.redirect("/signup")
    }
}
module.exports.renderLogin = (req,res)=>{
    res.render("users/login.ejs")
}
 module.exports.login = async(req,res)=> {
   req.flash("success","Welcome Back to Your Account");
   let redirectUrl = res.locals.redirectUrl || "/listing";
   res.redirect(redirectUrl);
}
module.exports.logout = (req,res,next)=>{
    req.logOut((err)=>{
        if(err){
       return next(err);
    }
    req.flash("success","Your are successfully Logged Out!");
    res.redirect("/listing");
    })
}
