const Itinerary = require('../models/itineraryModel');
const { generateItinerary } = require('../utils/geminiService');
const logger = require('../utils/logger');

exports.generate = async (req, res, next) => {
  try {
    const { destination, startDate, endDate, budget, travelStyle, interests, title } = req.body;
    if (new Date(endDate) < new Date(startDate)) {
      return res.status(400).json({ message: 'End date must be on or after start date.' });
    }

    let content;
    try {
      content = await generateItinerary({ destination, startDate, endDate, budget, travelStyle, interests });
    } catch (aiErr) {
      logger.error('Gemini generation failed: ' + aiErr.message);
      return res.status(aiErr.statusCode || 502).json({
        message: aiErr.publicMessage || aiErr.message || 'AI generation failed. Please try again later.',
      });
    }

    const saved = await Itinerary.create({
      userId: req.user.id,
      title: title || `${destination} Trip`,
      destination,
      startDate,
      endDate,
      budget,
      travelStyle,
      interests: Array.isArray(interests) ? interests : [interests],
      content,
    });

    res.status(201).json({ message: 'Itinerary generated', itinerary: saved });
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const itineraries = await Itinerary.findAllByUser(req.user.id);
    res.json({ itineraries });
  } catch (err) {
    next(err);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const itinerary = await Itinerary.findById(req.params.id, req.user.id);
    if (!itinerary) return res.status(404).json({ message: 'Itinerary not found' });
    res.json({ itinerary });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { title, destination, startDate, endDate, budget, travelStyle, interests, content } = req.body;
    const updated = await Itinerary.update(req.params.id, req.user.id, {
      title, destination, startDate, endDate, budget, travelStyle, interests, content,
    });
    if (!updated) return res.status(404).json({ message: 'Itinerary not found' });
    res.json({ message: 'Itinerary updated', itinerary: updated });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const deleted = await Itinerary.delete(req.params.id, req.user.id);
    if (!deleted) return res.status(404).json({ message: 'Itinerary not found' });
    res.json({ message: 'Itinerary deleted' });
  } catch (err) {
    next(err);
  }
};
