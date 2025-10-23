const mongoose = require("mongoose");
const listing = require("../models/listing.js")
const initdata = require("./data.js")


main()
.then(res=>console.log("db is on"))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/airbnb');
}

const initdb = async()=>{
 
  await listing.insertMany(initdata.data);
}
initdb();