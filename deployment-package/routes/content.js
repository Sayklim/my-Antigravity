const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get Content by Key
router.get('/:key', async (req, res) => {
    const { key } = req.params;
    try {
        const content = await prisma.content.findUnique({
            where: { key }
        });
        if (content) {
            res.json(JSON.parse(content.value));
        } else {
            res.status(404).json({ error: 'Content not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch content' });
    }
});

// Update Content
router.post('/:key', async (req, res) => {
    const { key } = req.params;
    try {
        const content = await prisma.content.upsert({
            where: { key },
            update: { value: JSON.stringify(req.body) },
            create: { key, value: JSON.stringify(req.body) }
        });
        res.json(JSON.parse(content.value));
    } catch (error) {
        res.status(500).json({ error: 'Failed to update content' });
    }
});

module.exports = router;
