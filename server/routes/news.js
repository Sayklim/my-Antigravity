const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get All News
router.get('/', async (req, res) => {
    try {
        const news = await prisma.news.findMany({
            orderBy: { id: 'desc' }
        });
        res.json(news);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch news' });
    }
});

// Create News
router.post('/', async (req, res) => {
    try {
        const news = await prisma.news.create({
            data: req.body
        });
        res.json(news);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create news' });
    }
});

// Update News
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const news = await prisma.news.update({
            where: { id: parseInt(id) },
            data: req.body
        });
        res.json(news);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update news' });
    }
});

// Delete News
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.news.delete({
            where: { id: parseInt(id) }
        });
        res.json({ message: 'News deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete news' });
    }
});

module.exports = router;
