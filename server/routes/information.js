const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { verifyToken } = require('../middleware/auth');
const upload = require('../middleware/upload');

const prisma = new PrismaClient();

// Get All Information Center Items
router.get('/', async (req, res) => {
    try {
        const items = await prisma.informationCenter.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(items);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch information center items' });
    }
});

// Create Item
router.post('/', verifyToken, upload.array('files', 10), async (req, res) => {
    try {
        const { title, summary, description, category, link, type, resources } = req.body;

        // Parse existing resources or start new
        let parsedResources = {};
        try {
            parsedResources = typeof resources === 'string' ? JSON.parse(resources) : (resources || {});
        } catch (e) {
            parsedResources = {};
        }

        // Handle uploaded files
        if (req.files && req.files.length > 0) {
            if (!parsedResources.images) parsedResources.images = [];
            if (!parsedResources.docs) parsedResources.docs = [];
            if (!parsedResources.media) parsedResources.media = [];

            req.files.forEach(file => {
                const path = `/uploads/${file.filename}`;
                if (file.mimetype.startsWith('image/')) {
                    parsedResources.images.push(path);
                } else if (file.mimetype.startsWith('video/') || file.mimetype.startsWith('audio/')) {
                    parsedResources.media.push(path);
                } else {
                    parsedResources.docs.push({ name: file.originalname, path });
                }
            });
        }

        const data = {
            title,
            summary,
            description,
            category,
            link: link || '',
            type: type || 'Article',
            resources: JSON.stringify(parsedResources)
        };

        const item = await prisma.informationCenter.create({
            data
        });
        res.json(item);
    } catch (error) {
        console.error('Error creating info item:', error.message, error.stack);
        res.status(500).json({ error: 'Failed to create item', details: error.message });
    }
});

// Update Item
router.put('/:id', verifyToken, upload.array('files', 10), async (req, res) => {
    const { id } = req.params;
    try {
        const { title, summary, description, category, link, type, resources } = req.body;

        let parsedResources = {};
        try {
            parsedResources = typeof resources === 'string' ? JSON.parse(resources) : (resources || {});
        } catch (e) {
            parsedResources = {};
        }

        // Handle new uploaded files
        if (req.files && req.files.length > 0) {
            if (!parsedResources.images) parsedResources.images = [];
            if (!parsedResources.docs) parsedResources.docs = [];
            if (!parsedResources.media) parsedResources.media = [];

            req.files.forEach(file => {
                const path = `/uploads/${file.filename}`;
                if (file.mimetype.startsWith('image/')) {
                    parsedResources.images.push(path);
                } else if (file.mimetype.startsWith('video/') || file.mimetype.startsWith('audio/')) {
                    parsedResources.media.push(path);
                } else {
                    parsedResources.docs.push({ name: file.originalname, path });
                }
            });
        }

        const data = {
            title,
            summary,
            description,
            category,
            link,
            type,
            resources: JSON.stringify(parsedResources)
        };

        const item = await prisma.informationCenter.update({
            where: { id: parseInt(id) },
            data
        });
        res.json(item);
    } catch (error) {
        console.error('Error updating info item:', error.message, error.stack);
        res.status(500).json({ error: 'Failed to update item', details: error.message });
    }
});

// Delete Item
router.delete('/:id', verifyToken, async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.informationCenter.delete({
            where: { id: parseInt(id) }
        });
        res.json({ message: 'Item deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete item' });
    }
});

module.exports = router;
