import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

setTimeout(async () => {
    try {
        const hashedPassword = await bcrypt.hash('password123', 10);
        const user = await User.findOneAndUpdate(
            { email: 'siddheshhembade@gmail.com' },
            { password: hashedPassword },
            { new: true }
        );
        if (user) {
            console.log('--- PASSWORD RESET --- Password updated for:', user.email);
            console.log('New password is: password123');
        } else {
            console.log('--- NOT FOUND --- User not found.');
        }
    } catch (e) {
        console.error('Error:', e);
    } finally {
        process.exit();
    }
}, 2000);
