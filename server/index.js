const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/news', require('./routes/news'));
app.use('/api/sectors', require('./routes/sectors'));
app.use('/api/content', require('./routes/content'));
app.use('/api/interactions', require('./routes/interactions'));

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', database: 'mysql' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
