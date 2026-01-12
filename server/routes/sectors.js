const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const upload = require('../middleware/upload');

const prisma = new PrismaClient();

// Get All Sectors
router.get('/', async (req, res) => {
    try {
        const sectors = await prisma.sector.findMany();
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

// Get Single Sector (with dedicated news)
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const sector = await prisma.sector.findUnique({
            where: { id },
            include: {
                news: {
                    orderBy: { id: 'desc' },
                    take: 5 // Get latest 5 news for this sector
                }
            }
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
router.post('/', upload.single('image'), async (req, res) => {
    const { id, name, desc, subSectors, stats, address, phone, email, website } = req.body;
    try {
        const data = {
            id,
            name,
            desc,
            subSectors: typeof subSectors === 'string' ? subSectors : JSON.stringify(subSectors || []),
            stats: typeof stats === 'string' ? stats : JSON.stringify(stats || []),
            address,
            phone,
            email,
            website
        };

        if (req.file) {
            data.image = `/uploads/${req.file.filename}`;
        } else if (req.body.image) {
            data.image = req.body.image; // Support base64 or external url if still provided
        }

        const sector = await prisma.sector.create({
            data: data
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
router.put('/:id', upload.single('image'), async (req, res) => {
    const { id } = req.params;
    const { name, desc, subSectors, stats, address, phone, email, website } = req.body;
    try {
        const data = {
            name,
            desc,
            address,
            phone,
            email,
            website
        };

        if (subSectors) data.subSectors = typeof subSectors === 'string' ? subSectors : JSON.stringify(subSectors);
        if (stats) data.stats = typeof stats === 'string' ? stats : JSON.stringify(stats);

        if (req.file) {
            data.image = `/uploads/${req.file.filename}`;
        } else if (req.body.image) {
            data.image = req.body.image;
        }

        const sector = await prisma.sector.update({
            where: { id },
            data: data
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
