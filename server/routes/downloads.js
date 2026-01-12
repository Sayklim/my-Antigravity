const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const upload = require('../middleware/upload');

const prisma = new PrismaClient();

// Get All Downloads
router.get('/', async (req, res) => {
    try {
        const items = await prisma.download.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(items);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch downloads' });
    }
});

// Create Download
router.post('/', upload.single('file'), async (req, res) => {
    try {
        const data = {
            title: req.body.title,
            description: req.body.description || '',
            category: req.body.category,
            size: req.body.size || '',
            fileUrl: req.file ? `/uploads/${req.file.filename}` : req.body.fileUrl
        };

        const item = await prisma.download.create({ data });
        res.json(item);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create download' });
    }
});

// Update Download
router.put('/:id', upload.single('file'), async (req, res) => {
    const { id } = req.params;
    try {
        const data = {
            title: req.body.title,
            description: req.body.description || '',
            category: req.body.category,
            size: req.body.size || ''
        };

        // Only update fileUrl if a new file was uploaded
        if (req.file) {
            data.fileUrl = `/uploads/${req.file.filename}`;
        } else if (req.body.fileUrl) {
            data.fileUrl = req.body.fileUrl;
        }

        const item = await prisma.download.update({
            where: { id: parseInt(id) },
            data
        });
        res.json(item);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update download' });
    }
});

// Delete Download
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.download.delete({
            where: { id: parseInt(id) }
        });
        res.json({ message: 'Download deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete download' });
    }
});

module.exports = router;
