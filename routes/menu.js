const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');

// @route   GET /api/menu
// @desc    Get all dishes
// @access  Public
router.get('/', menuController.getAllDishes);

// @route   GET /api/menu/category/:category
// @desc    Get dishes by category
// @access  Public
router.get('/category/:category', menuController.getDishesByCategory);

// @route   GET /api/menu/:id
// @desc    Get dish by ID
// @access  Public
router.get('/:id', menuController.getDishById);

// @route   POST /api/menu
// @desc    Create dish (for seeding)
// @access  Public (should be admin only in production)
router.post('/', menuController.createDish);

module.exports = router;