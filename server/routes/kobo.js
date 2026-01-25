const express = require('express');
const router = express.Router();

// Proxy route to fetch Kobo data
router.get('/data', async (req, res) => {
    try {
        const KOBO_TOKEN = process.env.KOBO_TOKEN;
        const KOBO_SERVER = process.env.KOBO_SERVER || 'kf.kobotoolbox.org';

        // Dynamic UID from query OR environment default
        let KOBO_ASSET_UID = req.query.assetUid || process.env.KOBO_ASSET_UID;
        if (KOBO_ASSET_UID) KOBO_ASSET_UID = KOBO_ASSET_UID.trim();

        if (!KOBO_TOKEN || !KOBO_ASSET_UID) {
            return res.status(400).json({ error: 'Kobo credentials or Asset UID not configured' });
        }

        const dataUrl = `https://${KOBO_SERVER}/api/v2/assets/${KOBO_ASSET_UID}/data.json`;
        const assetUrl = `https://${KOBO_SERVER}/api/v2/assets/${KOBO_ASSET_UID}/?format=json`;

        const headers = {
            'Authorization': `Token ${KOBO_TOKEN}`
        };

        // Fetch both data and asset metadata
        const [dataRes, assetRes] = await Promise.all([
            fetch(dataUrl, { headers }),
            fetch(assetUrl, { headers })
        ]);

        if (!dataRes.ok || !assetRes.ok) {
            throw new Error(`Kobo API error: Data(${dataRes.status}) Asset(${assetRes.status})`);
        }

        const data = await dataRes.json();
        const asset = await assetRes.json();

        res.json({
            results: data.results || [],
            metadata: {
                ...(asset.content || {}),
                form_title: asset.name
            }
        });
    } catch (error) {
        console.error('Kobo Integration Error:', error.message);
        res.status(500).json({
            error: 'Failed to fetch survey records',
            details: error.message,
            hint: !process.env.KOBO_TOKEN ? 'Missing Token' : (!req.query.assetUid && !process.env.KOBO_ASSET_UID ? 'Missing UID' : 'Connection Error')
        });
    }
});

module.exports = router;
