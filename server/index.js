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

// Serve static assets in production
const path = require('path');
// Check if built frontend exists
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// API routes are already defined above.
// For any other request, send the index.html from the build folder
app.get('*', (req, res) => {
  // If request asks for API but not found, 404
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ message: 'API endpoint not found' });
  }
  // Otherwise serve frontend
  if (require('fs').existsSync(path.join(distPath, 'index.html'))) {
    res.sendFile(path.join(distPath, 'index.html'));
  } else {
    res.json({ message: 'Welcome to MIDI Backend API. Frontend build not found.' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
