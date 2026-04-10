const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/rescuebite', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Routes
app.use('/api/food', require('./routes/food'));

app.get('/', (req, res) => {
  res.json({ message: 'RescueBite API is running!' });
});

app.listen(PORT, () => {
  console.log(`RescueBite server running on port ${PORT}`);
});
