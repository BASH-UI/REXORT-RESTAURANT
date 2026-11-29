
const express = require("express");

const app = express();
const PORT = 3000;

// Allow our server to understand JSON data
app.use(express.json());

// Serve our restaurant website
app.use(express.static(__dirname));

// Test route
app.get("/api/health", (req, res) => {
    res.json({
        message: "Rexort Restaurant backend is running!"
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
