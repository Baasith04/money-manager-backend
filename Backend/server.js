const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Import Model
const Transaction = require('./models/Transaction');

// --- ROUTES ---

// 1. GET (Read all)
app.get('/transactions', async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ date: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. POST (Create new)
app.post('/transactions', async (req, res) => {
  try {
    const newTransaction = new Transaction(req.body);
    const savedTransaction = await newTransaction.save();
    res.json(savedTransaction);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. PUT (Update existing) <--- NEW CODE HERE
app.put('/transactions/:id', async (req, res) => {
  try {
    // Find the transaction by ID and update it with the new data
    const updatedTransaction = await Transaction.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true } // Return the updated version
    );
    res.json(updatedTransaction);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
