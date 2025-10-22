const express = require('express');
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../init/ExpressError.js");
const {listingSchema,reviewSchema} = require("../schema.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js")

const validateReview = (req,res,next) => {
    let {error }= reviewSchema.validate(req.body);

   if(error) 
   {
      throw  new  ExpressError(400,error)
   }else  
   {
      next();
   }
}
//-----------------------------------------------------------------------------------------------------
const reviewController = require("../controllers/reviews.js");
//POST REVIEWS ROUTE

router.post("/",wrapAsync(reviewController.createReview));



//DELETE REVIEWS ROUTE

router.delete("/:reviewId",wrapAsync(reviewController.destroyReview));


module.exports = router;