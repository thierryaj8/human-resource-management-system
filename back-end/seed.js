require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./model/User');

async function seed() {
    await mongoose.connect(process.env.MONGODB_URI);

    const existing = await User.findOne({ username: 'ajenezaAdmin' });
    if (existing) {
        console.log('Admin user already exists.');
    } else {
        await User.create({ username: 'ajenezaAdmin', password: 'Admin123' });
        console.log('Admin user created: ajenezaAdmin');
    }

    await mongoose.disconnect();
}

seed().catch((err) => { console.error(err); process.exit(1); });
