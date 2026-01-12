const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Database connection logic for Plesk/Env support
if (!process.env.DATABASE_URL && process.env.DB_HOST && process.env.DB_USER && process.env.DB_NAME) {
    const { DB_USER, DB_PASSWORD, DB_HOST, DB_PORT, DB_NAME } = process.env;
    const passwordPart = DB_PASSWORD ? `:${DB_PASSWORD}` : '';
    const portPart = DB_PORT ? `:${DB_PORT}` : ':3306';
    process.env.DATABASE_URL = `mysql://${DB_USER}${passwordPart}@${DB_HOST}${portPart}/${DB_NAME}`;
    console.log('Constructed DATABASE_URL from environment variables.');
}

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
app.use('/api/information', require('./routes/information'));
app.use('/api/downloads', require('./routes/downloads'));
app.use('/api/users', require('./routes/users'));

// Serve static files
const path = require('path');
const distPath = path.resolve(__dirname, 'dist');
app.use('/assets', express.static(path.join(distPath, 'assets'), {
    immutable: true,
    maxAge: '1y'
}));
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));
app.use(express.static(distPath));

// Root route - Serve React App
app.get('/', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
});

// Health check with DB status
app.get('/api/health', async (req, res) => {
    let dbStatus = 'Checking...';
    let contentCount = 0;
    try {
        const { PrismaClient } = require('@prisma/client');
        const prisma = new PrismaClient();
        contentCount = await prisma.content.count();
        dbStatus = 'Connected';
    } catch (e) {
        dbStatus = 'Error: ' + e.message;
    }

    res.json({
        status: 'ok',
        database: dbStatus,
        contentCount: contentCount,
        dirname: __dirname,
        distPath: distPath,
        cwd: process.cwd()
    });
});

app.get('/api', (req, res) => {
    res.json({ message: 'Malachi API is running', version: '1.0.0' });
});

// Catch-all route to handle client-side routing
app.get('*', (req, res) => {
    // Check if the request is for the API
    if (req.originalUrl.startsWith('/api') || req.path.startsWith('/api')) {
        return res.status(404).json({ message: 'API endpoint not found' });
    }
    res.sendFile(path.join(distPath, 'index.html'));
});

// Start Server
// Start Server
// Start Server
const serverPort = typeof (PhusionPassenger) !== 'undefined' ? 'passenger' : PORT;
app.listen(serverPort, () => {
    if (serverPort !== 'passenger') {
        console.log(`Server is running on port ${PORT}`);
    }
});

module.exports = app;
