const express = require('express');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const router = express.Router();
const { verifyToken } = require('../middleware/auth'); // Assuming auth middleware exists

// Get all forms
router.get('/', async (req, res) => {
    try {
        const forms = await prisma.koboForm.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(forms);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch Kobo forms' });
    }
});

// Create new form
router.post('/', verifyToken, async (req, res) => {
    const { name, description, assetUid } = req.body;
    try {
        const newForm = await prisma.koboForm.create({
            data: { name, description, assetUid }
        });
        res.status(201).json(newForm);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create Kobo form', details: error.message });
    }
});

// Update form
router.put('/:id', verifyToken, async (req, res) => {
    const { id } = req.params;
    const { name, description, assetUid, isActive } = req.body;
    try {
        const updated = await prisma.koboForm.update({
            where: { id: parseInt(id) },
            data: { name, description, assetUid, isActive }
        });
        res.json(updated);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update Kobo form' });
    }
});

// Delete form
router.delete('/:id', verifyToken, async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.koboForm.delete({
            where: { id: parseInt(id) }
        });
        res.json({ message: 'Form deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete Kobo form' });
    }
});

module.exports = router;
