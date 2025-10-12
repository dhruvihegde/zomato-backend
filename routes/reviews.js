const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const authMiddleware = require('../middleware/auth');

// @route   POST /api/reviews
// @desc    Create review
// @access  Private
router.post('/', authMiddleware, reviewController.createReview);

// @route   GET /api/reviews
// @desc    Get all reviews
// @access  Public
router.get('/', reviewController.getAllReviews);

// @route   GET /api/reviews/restaurant/:restaurant
// @desc    Get reviews by restaurant
// @access  Public
router.get('/restaurant/:restaurant', reviewController.getReviewsByRestaurant);

module.exports = router;