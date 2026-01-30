const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Dummy data for transactions
const dummyTransactions = [
  {
    id: 1,
    from: "0xAbC1234567890123456789012345678901234567",
    to: "0xDeF4567890123456789012345678901234567890",
    amount: "0.5",
    timestamp: "2024-01-15T10:30:00Z",
    status: "success"
  },
  {
    id: 2,
    from: "0xXyz789012345678901234567890123456789012",
    to: "0xAbC1234567890123456789012345678901234567",
    amount: "1.2",
    timestamp: "2024-01-15T11:45:00Z",
    status: "success"
  },
  {
    id: 3,
    from: "0xMno456789012345678901234567890123456789",
    to: "0xPqr789012345678901234567890123456789012",
    amount: "0.8",
    timestamp: "2024-01-15T12:15:00Z",
    status: "pending"
  }
];

// API endpoint for transactions
app.get('/api/transactions', (req, res) => {
  res.json({
    success: true,
    count: dummyTransactions.length,
    transactions: dummyTransactions
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend server is running' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
  console.log(`API endpoint: http://localhost:${PORT}/api/transactions`);
});