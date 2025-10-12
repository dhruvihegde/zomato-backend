const mongoose = require('mongoose');
const Dish = require('./models/Dish');
require('dotenv').config();

const dishes = [
  { name: 'Margherita Pizza', description: 'Classic pizza with tomato, mozzarella, and basil', price: 12.99, category: 'Italian', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400' },
  { name: 'Spaghetti Carbonara', description: 'Creamy pasta with bacon and parmesan', price: 14.99, category: 'Italian', image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400' },
  { name: 'Lasagna', description: 'Layered pasta with meat sauce and cheese', price: 15.99, category: 'Italian', image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400' },
  { name: 'Fettuccine Alfredo', description: 'Creamy white sauce pasta', price: 13.99, category: 'Italian', image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400' },
  { name: 'Ravioli', description: 'Stuffed pasta with ricotta cheese', price: 16.99, category: 'Italian', image: 'https://thesageapron.com/wp-content/uploads/2023/04/Spinach-Ricotta-Ravioli-45.jpg' },
  { name: 'Tiramisu', description: 'Classic Italian coffee-flavored dessert', price: 7.99, category: 'Italian', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400' },
  { name: 'Risotto', description: 'Creamy Italian rice dish with mushrooms', price: 14.99, category: 'Italian', image: 'https://vikalinka.com/wp-content/uploads/2021/09/Prawn-Risotto-5-Edit.jpg' },
  { name: 'Butter Chicken', description: 'Tender chicken in creamy tomato sauce', price: 13.99, category: 'Indian', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400' },
  { name: 'Biryani', description: 'Aromatic rice with spiced meat', price: 15.99, category: 'Indian', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400' },
  { name: 'Palak Paneer', description: 'Spinach curry with cottage cheese', price: 11.99, category: 'Indian', image: 'https://www.vegrecipesofindia.com/wp-content/uploads/2021/06/palak-paneer-3.jpg' },
  { name: 'Tandoori Chicken', description: 'Grilled chicken marinated in yogurt and spices', price: 14.99, category: 'Indian', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400' },
  { name: 'Naan Bread', description: 'Fresh baked Indian flatbread', price: 3.99, category: 'Indian', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400' },
  { name: 'Samosa', description: 'Crispy pastry filled with spiced potatoes', price: 5.99, category: 'Indian', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400' },
  { name: 'Dal Makhani', description: 'Creamy lentil curry', price: 10.99, category: 'Indian', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400' },
  { name: 'Classic Burger', description: 'Beef patty with lettuce, tomato, and cheese', price: 11.99, category: 'American', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
  { name: 'BBQ Ribs', description: 'Tender ribs with BBQ sauce', price: 18.99, category: 'American', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400' },
  { name: 'Buffalo Wings', description: 'Spicy chicken wings with blue cheese', price: 10.99, category: 'American', image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400' },
  { name: 'Mac and Cheese', description: 'Creamy macaroni with cheddar cheese', price: 9.99, category: 'American', image: 'https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=400' },
  { name: 'Hot Dog', description: 'Classic American hot dog with toppings', price: 6.99, category: 'American', image: 'https://images.unsplash.com/photo-1612392062422-ef19b42f74df?w=400' },
  { name: 'Apple Pie', description: 'Traditional American dessert', price: 6.99, category: 'American', image: 'https://images.unsplash.com/photo-1535920527002-b35e96722eb9?w=400' }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected...');

    await Dish.deleteMany({});
    console.log('Dishes cleared...');

    await Dish.insertMany(dishes);
    console.log('✅ Sample dishes added successfully!');

    process.exit();
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
