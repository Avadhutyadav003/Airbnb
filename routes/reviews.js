const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js")
const Listing = require("../models/listing.js")
const expresserror = require("../utils/expresserror.js");
const {reviewSchema} = require("../schema.js")
const Review = require("../models/review.js");
const { isLogin, isReviewAutor } = require("../middelware.js");
const reviewController = require("../controller/review.js")

const validateReview = (req,res,next)=>{
let {error} = reviewSchema.validate(req.body);
if(error){
  let errmsg = error.details.map((el)=>el.message).join(",");
  throw  new expresserror(400,error)
}else{
  next();
}
}

router.post("/",isLogin, validateReview,wrapAsync (reviewController.newReview))



// review route delete 

router.delete("/:reviewId",isReviewAutor,wrapAsync(reviewController.destroyReview))

module.exports= router;