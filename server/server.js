const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv').config();
const connectDB = require('./config/db');
const wordRoutes = require('./routes/wordRoutes');

// 1. Connect to Database
connectDB();

const app = express();

// 2. Middleware
app.use(cors());
app.use(express.json()); // Allows us to parse JSON bodies

// 3. Routes
app.use('/api/words', wordRoutes);

// 4. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));