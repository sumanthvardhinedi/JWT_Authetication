const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const AuthRoutes = require('./Routes/AuthRoutes');
const app = express();
const cookieParser = require('cookie-parser');

// Middleware
app.use(cors({
    origin: "http://localhost:3000", // React frontend
    credentials: true
}));
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/jwt_auth', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Example API route
app.get('/api', (req, res) => {
    res.json({ message: "Hello from Express backend!" });
});

// Start server
app.listen(5000, () => {
    console.log('🚀 Server is running on port 5000');
});
app.use(cookieParser());
app.use("/", AuthRoutes);