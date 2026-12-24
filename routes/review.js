const express = require("express");
const router = express.Router({ mergeParams : true }); //for router object
const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/review.js");
const { validatereview, isLoggedIn, isReviewAuthor } = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");


//REVIEWS
//Post Review route
router.post("/", isLoggedIn, validatereview, wrapAsync(reviewController.createReview));

//Delete Review Route
router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;