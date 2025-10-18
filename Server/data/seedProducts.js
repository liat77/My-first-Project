import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/ProductModel.js';

dotenv.config();


(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);


    await Product.deleteMany();

    const products = [
      {
        title: 'small pool bag',
        description: 'Convenient and compact pool bag',
        price: 40,
        imageUrl: '/uploads/bag1.jpg',
      },
      {
        title: 'big pool bag',
        description: 'A large pool bag that holds everything',
        price: 230,
        imageUrl: '/uploads/bag2.jpg',
      },
      {
        title: 'Fitness bracelet',
        description: 'Waterproof fitness bracelet',
        price: 700,
        imageUrl: '/uploads/BlackFitnessBracelet.jpg',
      },
      {
        title: 'Earplugs',
        description: 'High-quality earplugs',
        price: 100,
        imageUrl: '/uploads/Earplugs.jpg',
      },
      {
       title: 'Training fins',
        description: 'fins to improve technique and leg strength',
        price: 200,
        imageUrl: '/uploads/BlackFitnessBracelet.jpg',
      },
      {
        title: 'Swimming goggles',
        description: 'Waterproof swimming goggles',
        price: 120,
        imageUrl: '/uploads/glassPool1.jpg',
      },
      {
        title: 'Swimming goggle',
        description: 'Swimming goggles for people who wear glasses',
        price: 240,
        imageUrl: '/uploads/glassPool2.jpg',
      },
      {
        title: 'Swimming goggle',
        description: 'Swimming goggles for children',
        price: 90,
        imageUrl: '/uploads/glassPool3.png',
      },
      {
        title: 'Black silicone cap',
        description: 'Waterproof silicone cap',
        price: 50,
        imageUrl: '/uploads/hatBlack.png',
      },
      {
        title: 'White silicone cap',
        description: 'Waterproof silicone cap with space for hair',
        price: 70,
        imageUrl: '/uploads/hatWhite.png',
      },
      {
        title: 'Foot float',
        description: 'Foot float for swimming training',
        price: 30,
        imageUrl: '/uploads/Poli.jpg',
      },
      {
        title: 'Energy snack',
        description: 'energy snack',
        price: 30,
        imageUrl: '/uploads/snack1.jpg',
      },
      {
        title: 'Energy snack',
        description: 'Low-calorie energy snack',
        price: 30,
        imageUrl: '/uploads/snack2.jpg',
      },
    ];

    await Product.insertMany(products);
    console.log("✅Products entered successfully!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
