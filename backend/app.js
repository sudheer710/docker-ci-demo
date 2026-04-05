// Simple Express server
const express = require('express');
const app = express();

const PORT = 3000;

// Root route
app.get('/', (req, res) => {
    res.send('Docker CI Pipeline is Working!');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});