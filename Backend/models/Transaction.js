const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  amount: {
    type: Number,
    required: [true, 'Please add a positive number']
  },
  category: {
    type: String,
    required: true
  },
  division: {
    type: String,
    required: true,
    enum: ['Office', 'Personal'] 
  },
  type: {
    type: String,
    required: true,
    enum: ['income', 'expense']
  },
  account: {
    type: String,
    required: true,
    enum: ['Cash', 'Bank', 'UPI']
  },
  date: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true }); // Adds createdAt and updatedAt automatically

module.exports = mongoose.model('Transaction', TransactionSchema);