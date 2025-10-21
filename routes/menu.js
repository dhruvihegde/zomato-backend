const express = require('express');
const router = express.Router();
const Dish = require('../models/Dish'); // path must be correct

// GET all dishes
router.get('/', async (req, res) => {
  try {
    const dishes = await Dish.find();
    console.log('Fetched dishes:', dishes); // debug line
    res.json(dishes);
  } catch (err) {
    console.error('Error fetching dishes:', err);
    res.status(500).json({ error: 'Failed to fetch dishes' });
  }
});

module.exports = router;

