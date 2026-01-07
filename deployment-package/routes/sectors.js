const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Helper to parse JSON fields
const parseSector = (sector) => ({
    ...sector,
    subSectors: JSON.parse(sector.subSectors),
    stats: JSON.parse(sector.stats)
});

// Get All Sectors
router.get('/', async (req, res) => {
    try {
        const sectors = await prisma.sector.findMany();
        res.json(sectors.map(parseSector));
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch sectors' });
    }
});

// Create Sector
router.post('/', async (req, res) => {
    try {
        const data = {
            ...req.body,
            id: req.body.id || req.body.name.toLowerCase().replace(/\s+/g, '-'),
            subSectors: JSON.stringify(req.body.subSectors),
            stats: JSON.stringify(req.body.stats)
        };
        const sector = await prisma.sector.create({ data });
        res.json(parseSector(sector));
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create sector' });
    }
});

// Update Sector
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const data = {
            ...req.body,
            subSectors: JSON.stringify(req.body.subSectors || []),
            stats: JSON.stringify(req.body.stats || {})
        };
        const sector = await prisma.sector.update({
            where: { id },
            data
        });
        res.json(parseSector(sector));
    } catch (error) {
        res.status(500).json({ error: 'Failed to update sector' });
    }
});

// Delete Sector
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.sector.delete({
            where: { id }
        });
        res.json({ message: 'Sector deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete sector' });
    }
});

module.exports = router;
