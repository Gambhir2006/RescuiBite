const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/rescuebite', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const foodSchema = new mongoose.Schema({
  title: String,
  type: String,
  quantity: Number,
  expiryTime: Date,
  location: String,
  price: Number,
  provider: String,
  createdAt: { type: Date, default: Date.now },
  status: { type: String, default: "available" }
});

const Food = mongoose.model('Food', foodSchema);

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'RescueBite API is running!', version: '1.0.0' });
});

// Get all food items
app.get('/api/food', async (req, res) => {
  try {
    const foods = await Food.find().sort({ createdAt: -1 });
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add new food item
app.post('/api/food', async (req, res) => {
  try {
    const food = new Food(req.body);
    const newFood = await food.save();
    res.status(201).json(newFood);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`RescueBite server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
