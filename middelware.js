const Listing = require("./models/listing");
const Review = require("./models/review");

module.exports.isLogin =(req,res,next)=>{
        if(!req.isAuthenticated()){
            req.session.redirectUrl  = req.originalUrl;
            req.flash("error","You Must Loggedin")
           return res.redirect("/login");
        }
        next();
}

module.exports.saveRedirectUrl = (req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
    
}

module.exports.isOwner = async (req, res, next) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing.owner.equals(req.user._id)) {
    req.flash("error", "You do not have access");
    return res.redirect(`/listing/${id}`);
  }

  next();
};


module.exports.isReviewAutor = async (req, res, next) => {
  const { reviewId, id } = req.params;   // ✅ correct param name
  const review = await Review.findById(reviewId);

  

  if (!review.author.equals(req.user._id)) {   // ✅ uses req.user._id (always defined)
    req.flash("error", "You do not have access");
    return res.redirect(`/listing/${id}`);
  }

  next();
};


