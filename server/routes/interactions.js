const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// POST /api/interactions/contact - Submit contact form
router.post('/contact', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        const newMsg = await prisma.contactMessage.create({
            data: { name, email, subject, message }
        });
        res.json(newMsg);
    } catch (error) {
        console.error('Contact error:', error);
        res.status(500).json({ error: 'Failed to send message' });
    }
});

// POST /api/interactions/subscribe - Subscribe to newsletter
router.post('/subscribe', async (req, res) => {
    try {
        const { email } = req.body;
        const sub = await prisma.subscriber.upsert({
            where: { email },
            update: { active: true },
            create: { email }
        });
        res.json(sub);
    } catch (error) {
        console.error('Subscribe error:', error);
        res.status(500).json({ error: 'Failed to subscribe' });
    }
});

// POST /api/interactions/feedback - Submit feedback
router.post('/feedback', async (req, res) => {
    try {
        const { rating, comment } = req.body;
        const feedback = await prisma.feedback.create({
            data: { rating: parseInt(rating), comment }
        });
        res.json(feedback);
    } catch (error) {
        console.error('Feedback error:', error);
        res.status(500).json({ error: 'Failed to submit feedback' });
    }
});

// GET /api/interactions/all - Get all interactions (Admin only)
// content-type check or simple auth middleware usually goes here
router.get('/all', async (req, res) => {
    try {
        const [messages, subscribers, feedback] = await Promise.all([
            prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' }, take: 50 }),
            prisma.subscriber.findMany({ orderBy: { createdAt: 'desc' }, take: 50 }),
            prisma.feedback.findMany({ orderBy: { createdAt: 'desc' }, take: 50 })
        ]);

        res.json({
            messages,
            subscribers,
            feedback
        });
    } catch (error) {
        console.error('Fetch interactions error:', error);
        res.status(500).json({ error: 'Failed to fetch interactions' });
    }
});

// POST /api/interactions/mark-read/:id - Mark message as read
router.post('/mark-read/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.contactMessage.update({
            where: { id: parseInt(id) },
            data: { read: true }
        });
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Update failed' });
    }
});

module.exports = router;
