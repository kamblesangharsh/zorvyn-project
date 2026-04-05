import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Record from '../models/Record.js';
import connectDB from '../config/db.js';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await Record.deleteMany();

    console.log('Data Cleared...');

    // Create Admin
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin',
    });

    // Create Analyst
    const analyst = await User.create({
      name: 'Analyst User',
      email: 'analyst@example.com',
      password: 'password123',
      role: 'analyst',
    });

    // Create Viewer
    const viewer = await User.create({
      name: 'Viewer User',
      email: 'viewer@example.com',
      password: 'password123',
      role: 'viewer',
    });

    console.log('Users Created...');

    // Create sample records
    const records = [
      {
        amount: 5000,
        type: 'income',
        category: 'Salary',
        date: new Date('2024-03-01'),
        note: 'Monthly salary',
        createdBy: admin._id,
      },
      {
        amount: 1200,
        type: 'expense',
        category: 'Rent',
        date: new Date('2024-03-05'),
        note: 'Office rent',
        createdBy: admin._id,
      },
      {
        amount: 300,
        type: 'expense',
        category: 'Utilities',
        date: new Date('2024-03-10'),
        note: 'Electricity bill',
        createdBy: admin._id,
      },
      {
        amount: 1500,
        type: 'income',
        category: 'Freelance',
        date: new Date('2024-03-15'),
        note: 'Project payment',
        createdBy: admin._id,
      },
      {
        amount: 450,
        type: 'expense',
        category: 'Food',
        date: new Date('2024-03-20'),
        note: 'Team lunch',
        createdBy: admin._id,
      }
    ];

    await Record.insertMany(records);
    console.log('Sample Records Created...');

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
