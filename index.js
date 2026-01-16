const express = require('express');
const connectDB = require('./config/database');
const authRoutes = require('./routes/authRoutes');
require('dotenv').config();
const cookieParser=require("cookie-parser");


const app = express();

// Connect to database
connectDB();

app.use(cookieParser());

// Middleware
app.use(express.json());

//mount Routes
app.use('/api/auth/v1', authRoutes);

app.get('/', (req, res) => {
  res.send('Hello World!');
}); 

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});



// to see- cookie parsaer