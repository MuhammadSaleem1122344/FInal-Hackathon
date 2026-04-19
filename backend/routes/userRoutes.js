const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const User = require('../models/User');

// @desc    Get user profile
// @route   GET /api/users/me
router.get('/me', protect, async (req, res) => {
  res.json(req.user);
});

// @desc    Update user profile
// @route   PUT /api/users/update
router.put('/update', protect, async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.name = req.body.name || user.name;
    user.skills = req.body.skills || user.skills;
    user.interests = req.body.interests || user.interests;
    user.location = req.body.location || user.location;

    const updatedUser = await user.save();
    res.json(updatedUser);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

module.exports = router;
