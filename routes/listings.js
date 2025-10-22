const express = require('express');
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const {listingSchema,reviewSchema} = require("../schema.js");
const ExpressError = require("../init/ExpressError.js");
const Listing = require("../models/listing.js");
const {isLoggedIn,isOwner} = require("../middleware.js");
const listingController = require("../controllers/listings.js")

const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});


router.route("/")
.get(wrapAsync(listingController.index))
.post(
    isLoggedIn,
    upload.single('listing[image]'),
    wrapAsync(listingController.createListing)
);
// INDEX ROUTE
router.get("/",wrapAsync(listingController.index));   


//new route

router.get("/new",listingController.renderNewForm);


router.route("/:id")
.get(listingController.showListing)
.put(
    isLoggedIn,
    isOwner,
    upload.single('listing[image]'),
    listingController.updateListing
)
.delete(
    isLoggedIn,
    isOwner,
    listingController.destroyListing
)

  

//EDIT ROUTE
router.get("/:id/edit",
    isLoggedIn,
    isOwner,
    listingController.renderEditForm
)

module.exports = router;