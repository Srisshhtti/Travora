const express = require('express');
const rateLimit = require('express-rate-limit');
const { body, param } = require('express-validator');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const { generate, getAll, getOne, update, remove } = require('../controllers/itineraryController');
const router = express.Router();
const travelStyles = ['Luxury', 'Budget', 'Adventure', 'Family', 'Solo'];
const generationLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: Number(process.env.AI_GENERATION_LIMIT) || 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'You have reached the hourly itinerary-generation limit. Please try again later.' },
});

router.use(auth);
router.post('/generate', generationLimiter, [
  body('destination').trim().isLength({ min: 2, max: 120 }).withMessage('Destination must be between 2 and 120 characters'),
  body('startDate').isISO8601().withMessage('A valid start date is required'),
  body('endDate').isISO8601().withMessage('A valid end date is required'),
  body('budget').isFloat({ min: 1, max: 10000000 }).withMessage('Budget must be a positive amount'),
  body('travelStyle').isIn(travelStyles).withMessage('Invalid travel style'),
  body('interests').isArray({ min: 1, max: 6 }).withMessage('Choose at least one interest'),
  body('interests.*').isIn(['Food', 'Nature', 'History', 'Shopping', 'Culture', 'Nightlife']),
  body('title').optional({ values: 'falsy' }).trim().isLength({ max: 100 }),
], validate, generate);
router.get('/', getAll);
router.get('/:id', [param('id').isInt({ min: 1 }).withMessage('Invalid itinerary ID')], validate, getOne);
router.put('/:id', [
  param('id').isInt({ min: 1 }).withMessage('Invalid itinerary ID'),
  body('title').optional().trim().isLength({ min: 1, max: 100 }),
], validate, update);
router.delete('/:id', [param('id').isInt({ min: 1 }).withMessage('Invalid itinerary ID')], validate, remove);
module.exports = router;
