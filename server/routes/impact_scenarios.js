const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { verifyToken } = require('../middleware/auth');
const upload = require('../middleware/upload');

const prisma = new PrismaClient();

// Get All
router.get('/', async (req, res) => {
    try {
        const items = await prisma.impactScenario.findMany({
            orderBy: { id: 'desc' }
        });
        res.json(items);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch impact scenarios' });
    }
});

// Create
router.post('/', verifyToken, upload.array('images', 10), async (req, res) => {
    try {
        const { title, summary, content } = req.body;
        const data = { title, summary, content };

        if (req.files && req.files.length > 0) {
            const imageUrls = req.files.map(file => `/uploads/${file.filename}`);
            data.images = JSON.stringify(imageUrls);
        }

        const item = await prisma.impactScenario.create({ data });
        res.json(item);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create impact scenario' });
    }
});

// Update
router.put('/:id', verifyToken, upload.array('images', 10), async (req, res) => {
    const { id } = req.params;
    try {
        const { title, summary, content, existingImages } = req.body;
        const data = { title, summary, content };

        let imageUrls = [];

        // Handle existing images (sent as JSON string from client)
        if (existingImages) {
            try {
                imageUrls = JSON.parse(existingImages);
            } catch (e) {
                console.error("Failed to parse existingImages", e);
            }
        }

        // Handle new uploads
        if (req.files && req.files.length > 0) {
            const newImages = req.files.map(file => `/uploads/${file.filename}`);
            imageUrls = [...imageUrls, ...newImages];
        }

        data.images = JSON.stringify(imageUrls);

        const item = await prisma.impactScenario.update({
            where: { id: parseInt(id) },
            data
        });
        res.json(item);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update impact scenario' });
    }
});

// Delete
router.delete('/:id', verifyToken, async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.impactScenario.delete({
            where: { id: parseInt(id) }
        });
        res.json({ message: 'Impact scenario deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete impact scenario' });
    }
});

module.exports = router;
