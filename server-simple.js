const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage for demo
let foods = [];

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'RescueBite API is running!' });
});

// Get all food items
app.get('/api/food', (req, res) => {
  res.json(foods);
});

// Add new food item
app.post('/api/food', (req, res) => {
  const food = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date(),
    status: "available"
  };
  foods.push(food);
  res.status(201).json(food);
});

app.listen(PORT, () => {
  console.log(`RescueBite server running on port ${PORT}`);
  console.log('MongoDB-free demo mode active');
});
