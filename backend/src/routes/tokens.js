const express = require('express');
const jwt = require('jsonwebtoken');
const RefreshToken = require('../models/RefreshToken');

const router = express.Router();

const REFRESH_EXPIRES = process.env.REFRESH_TOKEN_EXPIRES_IN || '30d';

router.post('/refresh', async (req, res) => {
  const { token } = req.body || {};
  if (!token) return res.status(400).json({ message: 'Refresh token missing' });
  try {
    const stored = await RefreshToken.findOne({ token });
    if (!stored) return res.status(401).json({ message: 'Invalid refresh token' });
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const access = jwt.sign({ sub: payload.sub, role: payload.role }, process.env.JWT_SECRET || 'secret', { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
    res.json({ token: access });
  } catch (err) { console.error(err); res.status(401).json({ message: 'Invalid token' }); }
});

router.post('/revoke', async (req, res) => {
  const { token } = req.body || {};
  if (!token) return res.status(400).json({ message: 'Refresh token missing' });
  try {
    await RefreshToken.deleteOne({ token });
    res.json({ message: 'Revoked' });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Error' }); }
});

module.exports = router;
