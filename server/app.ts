import express from 'express';

export const app = express();

app.get('/api/v1/status', (req, res) => {
    res.json({ status: 'ok' });
});
