const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Category = require('./models/Category');
const Product = require('./models/Product');

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to database to seed...');

    await Category.deleteMany();
    await Product.deleteMany();

    const techCategory = await Category.create({ name: 'Electronics', description: 'Gadgets' });
    const apparelCategory = await Category.create({ name: 'Clothing', description: 'Apparel' });

    await Product.create([
      { name: 'Wireless Mouse', description: 'Ergonomic mouse', price: 29.99, stock: 50, category: techCategory._id },
      { name: 'Mechanical Keyboard', description: 'RGB keyboard', price: 89.99, stock: 25, category: techCategory._id },
      { name: 'Cotton Hoodie', description: 'Comfortable hoodie', price: 45.00, stock: 40, category: apparelCategory._id }
    ]);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`Seeding error: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();