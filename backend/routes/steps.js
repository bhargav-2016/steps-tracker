const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Step = require('../models/Step');

// @route   GET /api/steps
// @desc    Get all step entries for the logged-in user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const steps = await Step.find({ user: req.user.id }).sort({ date: -1 });
    res.json(steps);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/steps
// @desc    Add a new step entry
// @access  Private
router.post('/', auth, async (req, res) => {
  const { date, steps, note } = req.body;
  try {
    const newStep = new Step({
      user: req.user.id,
      date,
      steps,
      note,
    });
    const step = await newStep.save();
    res.status(201).json(step);
  } catch (error) {
    // Handle duplicate date error
    if (error.code === 11000) {
      return res.status(400).json({ message: 'An entry for this date already exists.' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/steps/:id
// @desc    Update a step entry
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    let step = await Step.findById(req.params.id);
    if (!step) {
      return res.status(404).json({ message: 'Step entry not found' });
    }
    // Ensure the user owns the entry
    if (step.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }
    step = await Step.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    res.json(step);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/steps/:id
// @desc    Delete a step entry
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    let step = await Step.findById(req.params.id);
    if (!step) {
      return res.status(404).json({ message: 'Step entry not found' });
    }
    // Ensure the user owns the entry
    if (step.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }
    await Step.findByIdAndRemove(req.params.id);
    res.json({ message: 'Step entry removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
