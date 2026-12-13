const User = require('../models/userModel');

exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { name, travelStyle, interests, budgetLevel } = req.body;
    const user = await User.updateProfile(req.user.id, {
      name,
      travelStyle,
      interests,
      budgetLevel,
    });
    res.json({ message: 'Profile updated', user });
  } catch (err) {
    next(err);
  }
};
