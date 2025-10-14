const express = require('express');
const { body, validationResult } = require('express-validator');
const Task = require('../models/Task');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

const router = express.Router();

// All task routes protected
router.use(auth);

router.post('/', [ body('title').isLength({ min: 1 }) ], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const task = await Task.create({
      title: req.body.title,
      description: req.body.description,
      completed: false,
      owner: req.user.id
    });
    res.status(201).json(task);
  } catch (err) { next(err); }
});

router.get('/', async (req, res, next) => {
  try {
    let where = {};
    if (req.user.role !== 'admin') where.owner = req.user.id;
    const tasks = await Task.findAll({ where, order: [['createdAt', 'DESC']] });
    res.json(tasks);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && String(task.owner) !== String(req.user.id)) return res.status(403).json({ message: 'Forbidden' });
    res.json(task);
  } catch (err) { next(err); }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && String(task.owner) !== String(req.user.id)) return res.status(403).json({ message: 'Forbidden' });
    Object.assign(task, req.body);
    await task.save();
    res.json(task);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    // Only admin or owner can delete
    if (req.user.role !== 'admin' && String(task.owner) !== String(req.user.id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    await task.destroy();
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
});

module.exports = router;