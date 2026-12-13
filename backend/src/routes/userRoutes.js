const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const { getProfile, updateProfile } = require('../controllers/userController');

const router = express.Router();

router.get('/profile', auth, getProfile);

router.put(
  '/profile',
  auth,
  [
    body('travelStyle')
      .optional()
      .isIn(['Luxury', 'Budget', 'Adventure', 'Family', 'Solo'])
      .withMessage('Invalid travel style'),
    body('interests').optional().isArray().withMessage('Interests must be an array'),
    body('budgetLevel').optional().isNumeric().withMessage('Budget level must be numeric'),
  ],
  validate,
  updateProfile
);

module.exports = router;
