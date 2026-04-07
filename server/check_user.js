import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

setTimeout(async () => {
    try {
        const user = await User.findOne({ email: 'siddheshhembade@gmail.com' });
        if (user) {
            console.log('--- FOUND --- User found:', user.email);
        } else {
            console.log('--- NOT FOUND --- User not found.');
        }
    } catch (e) {
        console.error('Error:', e);
    } finally {
        process.exit();
    }
}, 2000);
