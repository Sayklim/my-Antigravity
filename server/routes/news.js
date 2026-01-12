const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const upload = require('../middleware/upload');

const prisma = new PrismaClient();

// Get All News
router.get('/', async (req, res) => {
    try {
        const { sectorId } = req.query;
        const news = await prisma.news.findMany({
            where: sectorId ? { sectorId } : {},
            orderBy: { id: 'desc' },
            include: {
                _count: {
                    select: { comments: true, ratings: true }
                }
            }
        });
        res.json(news);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch news' });
    }
});

// Get Single News with comments and ratings
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const item = await prisma.news.findUnique({
            where: { id: parseInt(id) },
            include: {
                comments: { orderBy: { createdAt: 'desc' } },
                ratings: true
            }
        });
        if (!item) return res.status(404).json({ error: 'News not found' });

        // Calculate average rating
        const avgRating = item.ratings.length > 0
            ? item.ratings.reduce((acc, curr) => acc + curr.rating, 0) / item.ratings.length
            : 0;

        res.json({ ...item, avgRating });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch news item' });
    }
});

// Create News (Support for file upload)
router.post('/', upload.single('image'), async (req, res) => {
    try {
        const data = { ...req.body };
        if (req.file) {
            data.image = `/uploads/${req.file.filename}`;
        }
        const news = await prisma.news.create({
            data: data
        });
        res.json(news);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create news' });
    }
});

// Update News
router.put('/:id', upload.single('image'), async (req, res) => {
    const { id } = req.params;
    try {
        const data = { ...req.body };
        if (req.file) {
            data.image = `/uploads/${req.file.filename}`;
        }
        const news = await prisma.news.update({
            where: { id: parseInt(id) },
            data: data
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

// --- Comments & Ratings ---

// Add Comment
router.post('/:id/comments', async (req, res) => {
    const { id } = req.params;
    const { name, content } = req.body;
    try {
        const comment = await prisma.comment.create({
            data: {
                newsId: parseInt(id),
                name,
                content
            }
        });
        res.json(comment);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to add comment' });
    }
});

// Add Rating
router.post('/:id/ratings', async (req, res) => {
    const { id } = req.params;
    const { rating } = req.body;
    try {
        const newRating = await prisma.newsRating.create({
            data: {
                newsId: parseInt(id),
                rating: parseInt(rating)
            }
        });
        res.json(newRating);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to add rating' });
    }
});

module.exports = router;
