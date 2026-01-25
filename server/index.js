const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const dotenv = require('dotenv');

const path = require('path');
dotenv.config({ path: path.resolve(__dirname, '.env') });
console.log('App initialization...');
console.log('__dirname:', __dirname);
console.log('Uploads path resolved to:', path.join(__dirname, 'public/uploads'));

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
app.use(helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false
}));

// Logger to see what's reaching the app on Plesk
app.use((req, res, next) => {
    if (req.url.startsWith('/uploads') || req.url.startsWith('/api')) {
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    }
    next();
});

// Rate limiting
const limiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 1000, // Limit each IP to 1000 requests per minute
    message: 'Too many requests from this IP, please try again after a minute'
});
app.use('/api/', limiter);

// CORS configuration - restrict to specific origins in production
const corsOptions = {
    origin: process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : '*',
    optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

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
app.use('/api/kobo', require('./routes/kobo'));
app.use('/api/kobo-forms', require('./routes/koboForms'));
app.use('/api/impact-scenarios', require('./routes/impact_scenarios'));

// Serve static files
// Serve static files
const distPath = path.resolve(__dirname, 'dist');

// Assets from dist are usually accessible, but we keep them here
app.use('/assets', express.static(path.join(distPath, 'assets'), {
    immutable: true,
    maxAge: '1y'
}));
app.use(express.static(distPath));

// Root route - Serve React App
app.get('/', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
});

// Health check with DB status and Deployment Diagnostics
app.get('/api/health', async (req, res) => {
    let dbStatus = 'Checking...';
    let contentCount = 0;
    let koboStatus = 'Not Configured';
    try {
        const { PrismaClient } = require('@prisma/client');
        const prisma = new PrismaClient();
        contentCount = await prisma.content.count();
        dbStatus = 'Connected';
    } catch (e) {
        dbStatus = 'Error: ' + e.message;
    }

    const koboTokenExists = !!process.env.KOBO_TOKEN;
    const koboAssetExists = !!process.env.KOBO_ASSET_UID;
    const envFileExists = require('fs').existsSync(path.resolve(__dirname, '.env'));
    const uploadsDirExists = require('fs').existsSync(path.join(__dirname, 'public/uploads'));

    // Check if there are any files in uploads
    let uploadFiles = [];
    if (uploadsDirExists) {
        try {
            uploadFiles = require('fs').readdirSync(path.join(__dirname, 'public/uploads')).slice(0, 5);
        } catch (e) { }
    }

    if (koboTokenExists && koboAssetExists) {
        koboStatus = 'Configured';
    } else {
        koboStatus = `Missing: ${!koboTokenExists ? 'KOBO_TOKEN ' : ''}${!koboAssetExists ? 'KOBO_ASSET_UID' : ''}`;
    }

    res.json({
        status: 'ok',
        database: dbStatus,
        contentCount: contentCount,
        koboStatus: koboStatus,
        koboConfigured: koboTokenExists && koboAssetExists,
        envFileExists: envFileExists,
        uploadsDirExists: uploadsDirExists,
        uploadsPath: path.join(__dirname, 'public/uploads'),
        sampleUploads: uploadFiles,
        nodeVersion: process.version,
        dirname: __dirname,
        cwd: process.cwd(),
        envPath: path.resolve(__dirname, '.env')
    });
});

app.get('/api', (req, res) => {
    res.json({ message: 'Malachi API is running', version: '1.0.0' });
});

// Custom route to stream media - ensures compatibility with Plesk/Passenger
app.get('/api/media/:filename', (req, res) => {
    try {
        const { filename } = req.params;

        // 1. Sanitize filename: Strip any directory traversals (e.g., ../)
        const sanitizedFilename = path.basename(filename);

        // 2. Define absolute uploads path
        const uploadsBase = path.resolve(__dirname, 'public/uploads');
        const filePath = path.join(uploadsBase, sanitizedFilename);

        // 3. Directory Integrity Check: Ensure resolved path is still inside uploadsBase
        if (!filePath.startsWith(uploadsBase)) {
            return res.status(403).json({ error: 'Access denied: Directory traversal attempted' });
        }

        // 4. White-list extensions for streaming
        const allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg'];
        const ext = path.extname(sanitizedFilename).toLowerCase();

        if (!allowedExtensions.includes(ext)) {
            return res.status(403).json({ error: 'Access denied: Unsupported file type', ext });
        }

        // 5. Final existence check and send
        if (require('fs').existsSync(filePath)) {
            res.sendFile(filePath);
        } else {
            res.status(404).json({ error: 'Media not found', filename: sanitizedFilename });
        }
    } catch (err) {
        console.error('Media proxy error:', err);
        res.status(500).json({ error: 'Internal server error processing media' });
    }
});

// Catch-all route to handle client-side routing
app.get('*', (req, res) => {
    // Check if the request is for the API
    if (req.originalUrl.startsWith('/api') || req.path.startsWith('/api')) {
        return res.status(404).json({ message: 'API endpoint not found' });
    }
    // If it's an /uploads request that reached here, it's truly a 404
    if (req.path.startsWith('/uploads')) {
        return res.status(404).json({ message: 'File not found on server' });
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
