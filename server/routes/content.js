const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { verifyToken } = require('../middleware/auth');

const prisma = new PrismaClient();

// Helper to get content by key
const getContent = async (key) => {
    const content = await prisma.content.findUnique({ where: { key } });
    try {
        return content ? JSON.parse(content.value) : null;
    } catch (e) {
        console.error(`Failed to parse content for key: ${key}`, e);
        return {}; // Return empty object instead of crashing
    }
};

// Helper to set content by key
const setContent = async (key, value) => {
    const stringValue = JSON.stringify(value);
    return await prisma.content.upsert({
        where: { key },
        update: { value: stringValue },
        create: { key, value: stringValue }
    });
};

// Get Home Content
router.get('/home', async (req, res) => {
    try {
        const data = await getContent('home');
        res.json(data || {});
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch home content' });
    }
});

// Update Home Content
router.post('/home', verifyToken, async (req, res) => {
    try {
        console.log('UPDATING HOME CONTENT. Keys:', Object.keys(req.body));
        await setContent('home', req.body);
        res.json(req.body);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update home content' });
    }
});

// Get About Content
router.get('/about', async (req, res) => {
    try {
        const data = await getContent('about');
        res.json(data || {});
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch about content' });
    }
});

// Update About Content
router.post('/about', verifyToken, async (req, res) => {
    try {
        await setContent('about', req.body);
        res.json(req.body);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update about content' });
    }
});

// Get Contact Content
router.get('/contact', async (req, res) => {
    try {
        const data = await getContent('contact');
        res.json(data || {});
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch contact content' });
    }
});

// Update Contact Content
router.post('/contact', verifyToken, async (req, res) => {
    try {
        await setContent('contact', req.body);
        res.json(req.body);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update contact content' });
    }
});

// Get Footer Content
router.get('/footer', async (req, res) => {
    try {
        const data = await getContent('footer');
        res.json(data || {});
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch footer content' });
    }
});

// Update Footer Content
router.post('/footer', verifyToken, async (req, res) => {
    try {
        await setContent('footer', req.body);
        res.json(req.body);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update footer content' });
    }
});

// Get Sectors Content
router.get('/sectors', async (req, res) => {
    try {
        const data = await getContent('sectors');
        res.json(data || {});
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch sectors content' });
    }
});

// Update Sectors Content
router.post('/sectors', verifyToken, async (req, res) => {
    try {
        await setContent('sectors', req.body);
        res.json(req.body);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update sectors content' });
    }
});

module.exports = router;
