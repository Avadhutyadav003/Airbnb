const express = require("express");
const User = require("../models/user.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middelware.js");
const router =  express.Router();
const userController= require("../controller/user.js");
const wrapAsync = require("../utils/wrapAsync.js");

router.route("/signup").get(userController.renderSignup).post(wrapAsync(userController.signup))

router.route("/login").get(userController.renderLogin).post(saveRedirectUrl, passport.authenticate("local",{failureRedirect:"/login",failureFlash:true}),wrapAsync(userController.login))

router.get("/logout",userController.logout)

module.exports = router;