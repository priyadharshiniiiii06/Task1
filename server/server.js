
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
    res.send('Welcome to FoodieHub Backend!');
});

app.get('/api/health', (req, res) => {
    res.json({
        status: 'success',
        message: 'FoodieHub API is running!'
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});