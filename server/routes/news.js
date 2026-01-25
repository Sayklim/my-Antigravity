const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const upload = require('../middleware/upload');
const { verifyToken } = require('../middleware/auth');

const prisma = new PrismaClient();

// Get All News
router.get('/', async (req, res) => {
    try {
        const { sectorId } = req.query;
        const news = await prisma.news.findMany({
            where: sectorId ? { sector: { id: sectorId } } : {},
            orderBy: { id: 'desc' },
            include: {
                _count: {
                    select: { comments: true, ratings: true }
                }
            }
        });
        res.json(news);
    } catch (error) {
        console.error('Error fetching news:', error.message, error.stack);
        res.status(500).json({ error: 'Failed to fetch news', details: error.message });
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
router.post('/', verifyToken, upload.single('image'), async (req, res) => {
    try {
        const { title, date, status, summary, content, category, isArchived, sectorId } = req.body;

        const data = {
            title,
            date,
            status: status || 'Published',
            summary,
            content,
            category: category || 'HEAD_OFFICE',
            isArchived: isArchived === 'true' || isArchived === true,
            image: '' // Initialize with empty string
        };

        if (req.file) {
            data.image = `/uploads/${req.file.filename}`;
        } else if (req.body.image && req.body.image !== 'null' && req.body.image !== 'undefined') {
            data.image = req.body.image;
        }

        if (sectorId && sectorId !== 'null' && sectorId !== '') {
            data.sector = { connect: { id: sectorId } };
        }

        const news = await prisma.news.create({
            data: data,
            include: {
                _count: {
                    select: { comments: true, ratings: true }
                }
            }
        });
        res.json(news);
    } catch (error) {
        console.error('Error creating news:', error.message, error.stack);
        res.status(500).json({ error: 'Failed to create news', details: error.message });
    }
});

// Update News
router.put('/:id', verifyToken, upload.single('image'), async (req, res) => {
    const { id } = req.params;
    try {
        // We get sectorId as well, to handle re-assignment
        const { title, date, status, summary, content, category, isArchived, sectorId } = req.body;

        const data = {
            title,
            date,
            status,
            summary,
            content,
            category,
            isArchived: isArchived === 'true' || isArchived === true
        };

        // IMAGE LOGIC: 
        // 1. If a file is uploaded, use it.
        // 2. If no file, but a valid image string is provided, use it.
        // 3. Otherwise, don't update the image field (preserve existing).
        if (req.file) {
            data.image = `/uploads/${req.file.filename}`;
        } else if (req.body.image && req.body.image !== 'null' && req.body.image !== 'undefined') {
            data.image = req.body.image;
        }

        if (sectorId !== undefined) {
            if (sectorId && sectorId !== 'null' && sectorId !== '') {
                data.sector = { connect: { id: sectorId } };
            } else {
                data.sector = { disconnect: true };
            }
        }

        const news = await prisma.news.update({
            where: { id: parseInt(id) },
            data: data,
            include: {
                _count: {
                    select: { comments: true, ratings: true }
                }
            }
        });
        res.json(news);
    } catch (error) {
        console.error('Error updating news:', error.message, error.stack);
        res.status(500).json({ error: 'Failed to update news', details: error.message });
    }
});

// Delete News
router.delete('/:id', verifyToken, async (req, res) => {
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
