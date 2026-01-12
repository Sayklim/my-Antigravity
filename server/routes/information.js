const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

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
router.post('/', async (req, res) => {
    try {
        const item = await prisma.informationCenter.create({
            data: req.body
        });
        res.json(item);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create item' });
    }
});

// Update Item
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const item = await prisma.informationCenter.update({
            where: { id: parseInt(id) },
            data: req.body
        });
        res.json(item);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update item' });
    }
});

// Delete Item
router.delete('/:id', async (req, res) => {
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
