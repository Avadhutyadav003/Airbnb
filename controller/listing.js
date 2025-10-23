const Listing = require("../models/listing.js")
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const maptoken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: maptoken });


module.exports.index= async (req, res) => {
    const alllisting = await Listing.find({});
    res.render("listing/index.ejs", { alllisting })
}

module.exports.newListing = async (req, res) => {
    res.render("listing/new.ejs");
}

module.exports.new = async (req, res) => {
  let responce = await geocodingClient.forwardGeocode({
    query: req.body.listing.location,
    limit: 1
    })
  .send();
    let url =req.file.path;
    let filename = req.file.filename;
    const newlisting = new Listing(req.body.listing);
    newlisting.owner = req.user._id;
    newlisting.image = {url,filename}
    newlisting.geometry  = responce.body.features[0].geometry;
   let savelisting= await newlisting.save();
   console.log(savelisting);
    req.flash("success","New Propety is register");
    res.redirect("/listing");
}
module.exports.show = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({path:"reviews", populate:{path:"author"}}).populate("owner");
    if(!listing){
        req.flash("error","This Listing Does not exiest");
      return res.redirect("/listing");
    }
    console.log(listing.reviews);
    res.render("listing/show.ejs", { listing })
}
module.exports.edit=async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
     if(!listing){
        req.flash("error","This Listing Does not exiest");
       return res.redirect("/listing");
    }

    let originalImage = listing.image.url;
   originalImage = originalImage.replace("/upload","/upload/w_250");


    res.render("listing/edit.ejs", { listing,originalImage })
}

module.exports.update =  async (req, res) => {
    let { id } = req.params;
    const listing= await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    if(typeof req.file!=="undefined"){
    let url =req.file.path;
    let filename = req.file.filename;
    listing.image = {url,filename};
    await listing.save()
    }
    req.flash("success","Propety information is updated");
    res.redirect(`/listing/${id}`);
}

module.exports.delete= async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success","Property Was Deleted");
    res.redirect("/listing");
}