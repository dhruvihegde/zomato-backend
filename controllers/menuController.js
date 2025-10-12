const Dish = require('../models/Dish');

// Get all dishes
exports.getAllDishes = async (req, res) => {
  try {
    const dishes = await Dish.find({ available: true }).sort({ category: 1, name: 1 });
    res.json(dishes);
  } catch (error) {
    console.error('Get dishes error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get dishes by category
exports.getDishesByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const dishes = await Dish.find({ category, available: true }).sort({ name: 1 });
    res.json(dishes);
  } catch (error) {
    console.error('Get dishes by category error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get single dish
exports.getDishById = async (req, res) => {
  try {
    const { id } = req.params;
    const dish = await Dish.findById(id);
    
    if (!dish) {
      return res.status(404).json({ message: 'Dish not found' });
    }
    
    res.json(dish);
  } catch (error) {
    console.error('Get dish error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create dish (Admin only - for seeding data)
exports.createDish = async (req, res) => {
  try {
    const dish = await Dish.create(req.body);
    res.status(201).json({
      message: 'Dish created successfully',
      dish
    });
  } catch (error) {
    console.error('Create dish error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};