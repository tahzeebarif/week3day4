const express = require('express');
const Member = require('../models/Member');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, async (req, res) => {
  try {
    const members = await Member.find({ userId: req.user.id })
      .populate('projectIds', 'title status');
    res.json(members);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const member = await Member.findOne({ _id: req.params.id, userId: req.user.id })
      .populate('projectIds', 'title status');
    if (!member) return res.status(404).json({ error: 'Member not found' });
    res.json(member);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, role, email, skills = [], projectIds = [] } = req.body;
    if (!name || !role || !email)
      return res.status(400).json({ error: 'Name, role, and email required' });

    const avatar = name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
    const member = await Member.create({
      name, role, email, skills, projectIds, avatar,
      userId: req.user.id,
    });
    res.status(201).json(member);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    if (req.body.name) {
      req.body.avatar = req.body.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
    }
    const member = await Member.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );
    if (!member) return res.status(404).json({ error: 'Member not found' });
    res.json(member);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const member = await Member.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!member) return res.status(404).json({ error: 'Member not found' });
    res.json({ message: 'Member deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;