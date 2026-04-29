const mongoose = require('mongoose');

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('MongoDB connected');
        return true; // ✅ ye add karo
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        throw error; // ✅ ye add karo (important)
    }
}

module.exports = connectDB;