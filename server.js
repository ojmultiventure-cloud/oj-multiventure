const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// This line tells the server where to find our visual files (HTML/CSS)
app.use(express.static(path.join(__dirname, 'public')));

// When someone opens http://localhost:3000, send them the main homepage
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start listening for connections
app.listen(PORT, () => {
    console.log(`OJ Multi-Venture website is active! Open: http://localhost:${PORT}`);
});
