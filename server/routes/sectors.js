const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get All Sectors
router.get('/', async (req, res) => {
    try {
        const sectors = await prisma.sector.findMany();
        // Parse JSON strings back to objects if necessary,
        // but typically clients handle JSON parsing if we send as json.
        // However, Prisma returns 'stats' and 'subSectors' as strings because we defined them as String.
        // We should parse them before sending to frontend to maintain compatibility with expected JSON structure.
        const formattedSectors = sectors.map(sector => ({
            ...sector,
            subSectors: JSON.parse(sector.subSectors || '[]'),
            stats: JSON.parse(sector.stats || '[]')
        }));
        res.json(formattedSectors);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch sectors' });
    }
});

// Get Single Sector
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const sector = await prisma.sector.findUnique({
            where: { id }
        });
        if (!sector) return res.status(404).json({ error: 'Sector not found' });

        res.json({
            ...sector,
            subSectors: JSON.parse(sector.subSectors || '[]'),
            stats: JSON.parse(sector.stats || '[]')
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch sector' });
    }
});

// Create Sector
router.post('/', async (req, res) => {
    const { id, name, desc, image, subSectors, stats } = req.body;
    try {
        const sector = await prisma.sector.create({
            data: {
                id,
                name,
                desc,
                image,
                subSectors: JSON.stringify(subSectors),
                stats: JSON.stringify(stats)
            }
        });
        res.json({
            ...sector,
            subSectors: JSON.parse(sector.subSectors),
            stats: JSON.parse(sector.stats)
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create sector' });
    }
});

// Update Sector
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { name, desc, image, subSectors, stats } = req.body;
    try {
        const sector = await prisma.sector.update({
            where: { id },
            data: {
                name,
                desc,
                image,
                subSectors: JSON.stringify(subSectors),
                stats: JSON.stringify(stats)
            }
        });
        res.json({
            ...sector,
            subSectors: JSON.parse(sector.subSectors),
            stats: JSON.parse(sector.stats)
        });
    } catch (error) {
        console.error(error);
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
        console.error(error);
        res.status(500).json({ error: 'Failed to delete sector' });
    }
});

module.exports = router;
