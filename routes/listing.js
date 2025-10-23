const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js")
const expresserror = require("../utils/expresserror.js");
const { listingSchema } = require("../schema.js")
const { isLogin, isOwner } = require("../middelware.js");
const listingController = require("../controller/listing.js")
const multer = require('multer')
const { storage } = require("../cloudinary.js")
const upload = multer({ storage })

const validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    let errmsg = error.details.map((el) => el.message).join(",");
    throw new expresserror(400, error)
  } else {
    next();
  }
}

router.route("/").get(wrapAsync(listingController.index)).post(isLogin, upload.single('listing[image]'), validateListing, wrapAsync(listingController.new))

router.get("/new", isLogin, wrapAsync(listingController.newListing))
//show route
router.route("/:id").get(wrapAsync(listingController.show)).put(isLogin, isOwner,upload.single('listing[image]'),validateListing, wrapAsync(listingController.update)).delete(isLogin, isOwner, wrapAsync(listingController.delete))
//edit route
router.get("/:id/edit", isLogin, isOwner, wrapAsync(listingController.edit))

module.exports = router;


