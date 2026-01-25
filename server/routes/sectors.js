const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const upload = require('../middleware/upload');
const { verifyToken } = require('../middleware/auth');

const prisma = new PrismaClient();

// Get All Sectors
router.get('/', async (req, res) => {
    try {
        const sectors = await prisma.sector.findMany();
        const formattedSectors = sectors.map(sector => ({
            ...sector,
            subSectors: (() => {
                try {
                    return typeof sector.subSectors === 'string' ? JSON.parse(sector.subSectors || '[]') : (sector.subSectors || []);
                } catch (e) { return []; }
            })(),
            stats: (() => {
                try {
                    return typeof sector.stats === 'string' ? JSON.parse(sector.stats || '[]') : (sector.stats || []);
                } catch (e) { return []; }
            })()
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
            subSectors: (() => {
                try {
                    return typeof sector.subSectors === 'string' ? JSON.parse(sector.subSectors || '[]') : (sector.subSectors || []);
                } catch (e) { return []; }
            })(),
            stats: (() => {
                try {
                    return typeof sector.stats === 'string' ? JSON.parse(sector.stats || '[]') : (sector.stats || []);
                } catch (e) { return []; }
            })()
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch sector' });
    }
});

// Create Sector
router.post('/', verifyToken, upload.single('image'), async (req, res) => {
    const { id, name, desc, subSectors, stats, address, phone, email, website } = req.body;
    try {
        const data = {
            id,
            name,
            desc,
            subSectors: typeof subSectors === 'string' ? subSectors : JSON.stringify(subSectors || []),
            stats: typeof stats === 'string' ? stats : JSON.stringify(stats || { growth: '', export: '', jobs: '', projects: '' }),
            address,
            phone,
            email,
            website,
            image: '' // Initialize with empty string
        };

        if (req.file) {
            data.image = `/uploads/${req.file.filename}`;
        } else if (req.body.image && req.body.image !== 'null' && req.body.image !== 'undefined') {
            data.image = req.body.image;
        }

        const sector = await prisma.sector.create({
            data: data
        });
        res.json({
            ...sector,
            subSectors: JSON.parse(sector.subSectors || '[]'),
            stats: JSON.parse(sector.stats || '{}')
        });
    } catch (error) {
        console.error('Error creating sector:', error.message, error.stack);
        res.status(500).json({ error: 'Failed to create sector', details: error.message });
    }
});

// Update Sector
router.put('/:id', verifyToken, upload.single('image'), async (req, res) => {
    const { id: paramId } = req.params;
    const { name, desc, subSectors, stats, address, phone, email, website } = req.body;
    try {
        const data = {
            name,
            desc,
            address: address || '',
            phone: phone || '',
            email: email || '',
            website: website || ''
        };

        if (subSectors) data.subSectors = typeof subSectors === 'string' ? subSectors : JSON.stringify(subSectors);
        if (stats) data.stats = typeof stats === 'string' ? stats : JSON.stringify(stats);

        // IMAGE LOGIC: 
        // 1. If a file is uploaded, use it.
        // 2. If no file, but a valid image string is provided, use it.
        // 3. Otherwise, don't update the image field (preserve existing).
        if (req.file) {
            data.image = `/uploads/${req.file.filename}`;
        } else if (req.body.image && req.body.image !== 'null' && req.body.image !== 'undefined' && req.body.image !== '') {
            data.image = req.body.image;
        }

        const sector = await prisma.sector.update({
            where: { id: paramId },
            data: data
        });

        res.json({
            ...sector,
            subSectors: JSON.parse(sector.subSectors || '[]'),
            stats: JSON.parse(sector.stats || '{}')
        });
    } catch (error) {
        console.error('Error updating sector:', error.message, error.stack);
        res.status(500).json({ error: 'Failed to update sector', details: error.message });
    }
});

// Delete Sector
router.delete('/:id', verifyToken, async (req, res) => {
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
