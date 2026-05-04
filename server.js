// backend/index.js

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully.'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use(cors());
app.use(express.json());

// Import and use new routes
const authRoutes = require('./routes/authRoutes');
const creditCardsRoutes = require('./routes/creditCards');
const mutualFundsRoutes = require('./routes/mutualFunds');
const accountRoutes = require('./routes/accounts');
const expenseRoutes = require('./routes/expenses'); 
const incomeRoutes = require('./routes/incomes');   
const savingRoutes = require('./routes/savings');

app.get('/', (req, res) => {
  res.send('Backend server is running!');
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/credit-cards', creditCardsRoutes);
app.use('/api/v1/mutual-funds', mutualFundsRoutes);
app.use('/api/v1/accounts', accountRoutes);
app.use('/api/v1/expenses', expenseRoutes); 
app.use('/api/v1/incomes', incomeRoutes);   
app.use('/api/v1/savings', savingRoutes); 


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});