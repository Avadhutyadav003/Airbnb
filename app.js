if(process.env.NODE_ENV !="production"){
  require('dotenv').config()
}
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path")
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate")
const expresserror = require("./utils/expresserror.js");
const session = require("express-session");
const flash= require("connect-flash");
const passport=require("passport");
const LocalStratgy=require("passport-local")
const User = require("./models/user.js")

const listingRouter = require("./routes/listing.js")
const reviewsRouter = require("./routes/reviews.js")
const userRoute = require("./routes/user.js")

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}))
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"public")))


const sessionOptions = {
  secret:process.env.SECRET,
  resave: false,
  saveUninitialized:true,
  cookie:{
    expires:Date.now()+7*24*60*60*1000,
    maxAge:7*24*60*60*1000,
    httpOnly:true
  }
};


app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session())
passport.use(new LocalStratgy(User.authenticate()))
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


main().then(res=>console.log("db is on"))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/airbnb');
}
// app.get("/",(req,res)=>{
//     res.send("root is working");
// })

// app.get("/listing",async(req,res)=>{
//     let sample = new listing({
//      title:"The Dream Villa",
//      description:"the great creture of in the nature",
//      image:"",
//     price:1400,
//     location:"pune",
//     country:"india",
//     })
//    await sample.save().then(res=>{console.log(res)})
//    res.send("sucessfull")
// })

app.use((req,res,next)=>{
  res.locals.success =req.flash("success");
  res.locals.error =req.flash("error");
  res.locals.currUser = req.user;
  next();
})


app.use("/listing",listingRouter)

// review route 
app.use("/listing/:id/review",reviewsRouter)
app.use("/", userRoute)

app.all(/.*/, (req, res, next) => {
  next(new expresserror(404, "Page not found"));
});

app.use((err,req,res,next)=>{
const {statuscode=500,message="somthing went wrong"}=err;
res.status(statuscode).render("listing/error.ejs",{message});
})
app.listen(8080,()=>{
    console.log("Sever was start")
})