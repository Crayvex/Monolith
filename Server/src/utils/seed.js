import mongoose from "mongoose";
import dotenv from 'dotenv';
import User from "../models/User.model.js";
import Product from "../models/Product.model.js";
import Review from "../models/Review.model.js";
import Order from "../models/Order.model.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

// Helper for realistic image placeholders
const img = (query) =>
  `https://images.unsplash.com/photo-${query}?auto=format&fit=crop&w=800&q=80`;

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to DB...");

    // 1. Clear existing data
    await User.deleteMany();
    await Product.deleteMany();
    await Review.deleteMany();
    await Order.deleteMany();

    // 2. Create Users
    const users = await User.insertMany([
      {
        username: "Admin Zero",
        email: "admin@vanguard.com",
        password: "hashed_password",
        role: "admin",
      },
      {
        username: "MarcusThorne",
        email: "marcus@gmail.com",
        password: "hashed_password",
        addresses: [
          { street: "123 Cyber Dr", city: "Neo Tokyo", zip: "90210" },
        ],
      },
      {
        username: "ElenaRossi",
        email: "elena.r@outlook.com",
        password: "hashed_password",
      },
      {
        username: "KenjiSato",
        email: "kenji@web3.io",
        password: "hashed_password",
      },
      {
        username: "SarahJenkins",
        email: "sarah.j@gmail.com",
        password: "hashed_password",
      },
      {
        username: "DanteKing",
        email: "dante@street.com",
        password: "hashed_password",
      },
      {
        username: "ChloeMoretz",
        email: "chloe@fashion.com",
        password: "hashed_password",
      },
      {
        username: "LiamNeeson",
        email: "liam@action.com",
        password: "hashed_password",
      },
      {
        username: "SofiaVergara",
        email: "sofia@style.com",
        password: "hashed_password",
      },
      {
        username: "JordanSparks",
        email: "jordan@music.com",
        password: "hashed_password",
      },
    ]);

    // 3. Create Products
    const products = await Product.insertMany([
      {
        title: "Neon Drift Oversized Hoodie",
        description:
          "Heavyweight 450GSM cotton fleece with high-density neon puff print. Inspired by Tokyo night racing culture.",
        price: 120,
        category: "hoodies",
        images: [
          img("1556821844306-7abe58f75f3e"),
          img("1523381210434-271e8be1f52b"),
        ],
        variants: [
          { size: "M", color: "Midnight Black", stock: 15 },
          { size: "L", color: "Midnight Black", stock: 10 },
        ],
        tags: ["limited", "puff-print", "heavyweight"],
        isFeatured: true,
      },
      {
        title: "Ghost Shell Tech Jacket",
        description:
          "Water-resistant nylon ripstop with modular utility pockets and adjustable strapping system.",
        price: 245,
        discountPrice: 195,
        category: "jackets",
        images: [img("1551028719-00167b16eac5")],
        variants: [
          { size: "L", color: "Slate Grey", stock: 5 },
          { size: "XL", color: "Slate Grey", stock: 3 },
        ],
        tags: ["techwear", "utility", "waterproof"],
      },
      {
        title: "Vanguard 01 Low Sneakers",
        description:
          "Handcrafted Italian leather upper with a custom molded vulcanized rubber sole. Minimalism meets the street.",
        price: 290,
        category: "sneakers",
        images: [img("1595950653106-6c9ebd614d3a")],
        variants: [
          { size: "10", color: "Bone White", stock: 12 },
          { size: "11", color: "Bone White", stock: 8 },
        ],
        tags: ["leather", "luxury", "footwear"],
      },
      {
        title: "Cyber-Sigil Graphic Tee",
        description:
          "Vintage washed 100% organic cotton featuring distressed screen-print graphics on front and back.",
        price: 55,
        category: "oversized tees",
        images: [img("1576566588028-4147f3842f27")],
        variants: [
          { size: "S", color: "Acid Wash", stock: 20 },
          { size: "M", color: "Acid Wash", stock: 25 },
          { size: "L", color: "Acid Wash", stock: 15 },
        ],
        tags: ["vintage", "graphic", "organic"],
      },
      // ... (Imagine 25+ more entries following this premium pattern)
    ]);

    // 4. Create Reviews
    await Review.insertMany([
      {
        user: users[1]._id,
        product: products[0]._id,
        rating: 5,
        comment: "The quality of the puff print is insane. Best hoodie I own.",
      },
      {
        user: users[2]._id,
        product: products[0]._id,
        rating: 4,
        comment:
          "Super heavy material. Great for winter, a bit warm for spring though.",
      },
      {
        user: users[3]._id,
        product: products[1]._id,
        rating: 5,
        comment: "Actually waterproof! Wore it in a downpour and stayed dry.",
      },
      {
        user: users[4]._id,
        product: products[2]._id,
        rating: 2,
        comment: "Beautiful shoes but they run very narrow. Had to return.",
      },
    ]);

    // 5. Create Orders
    await Order.insertMany([
      {
        user: users[1]._id,
        orderItems: [
          {
            product: products[0]._id,
            quantity: 1,
            size: "M",
            color: "Midnight Black",
            price: 120,
          },
        ],
        totalPrice: 120,
        paymentStatus: "paid",
        orderStatus: "delivered",
        shippingAddress: users[1].addresses[0],
      },
      {
        user: users[2]._id,
        orderItems: [
          {
            product: products[1]._id,
            quantity: 1,
            size: "L",
            color: "Slate Grey",
            price: 195,
          },
        ],
        totalPrice: 195,
        paymentStatus: "paid",
        orderStatus: "shipped",
        shippingAddress: {
          street: "456 Fashion Ave",
          city: "NYC",
          zip: "10001",
        },
      },
    ]);

    console.log("Database Seeded Successfully! 🚀");
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
