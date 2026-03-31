const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Simple API endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'ZEC App API is running!' });
});

// Users endpoint (example)
app.get('/api/users', (req, res) => {
    res.json({ users: [] });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});