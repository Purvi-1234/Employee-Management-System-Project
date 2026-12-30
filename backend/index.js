require('dotenv').config(); // Move this to the top
const express = require('express');
const connectDB = require('./Models/db');
const EmployeeRouter = require('./Routes/EmployeeRoutes'); 

const app = express();
const bodyparser = require('body-parser');
const PORT = process.env.PORT || 8080;

const cors = require('cors'); // Add CORS middleware

app.use(cors()); // Use CORS globally




// Connect to MongoDB
connectDB();

// Middleware
app.use(bodyparser.json());

// Define a test route
app.get('/', (req, res) => {
    res.send('Employee Management System is running successfully');
});

app.use('/api/employees', EmployeeRouter);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
