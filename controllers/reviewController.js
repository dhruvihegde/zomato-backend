const Review = require('../models/Review');

// Create Review
exports.createReview = async (req, res) => {
  try {
    const { restaurantName, rating, comment } = req.body;
    const userId = req.user._id;

    // Validation
    if (!restaurantName || !rating || !comment) {
      return res.status(400).json({ message: 'Please provide all fields' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    const review = await Review.create({
      user: userId,
      restaurantName,
      rating,
      comment
    });

    // Populate user details
    await review.populate('user', 'name email');

    res.status(201).json({
      message: 'Review submitted successfully',
      review
    });
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get All Reviews
exports.getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get Reviews by Restaurant
exports.getReviewsByRestaurant = async (req, res) => {
  try {
    const { restaurant } = req.params;

    const reviews = await Review.find({ restaurantName: restaurant })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};