// routes/movies.js
const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const movieController = require('../controllers/movieController');

// Validation for creating a movie
const createValidation = [
  body('title').notEmpty().withMessage('Title is required').isLength({ max: 300 }).withMessage('Title too long'),
  body('year').optional().isInt({ min: 1800, max: 2100 }).withMessage('Year invalid')
];

router.get('/', movieController.getMovies);
router.get('/:id', movieController.getMovie);
router.post('/', createValidation, movieController.createMovie);
router.put('/:id', movieController.updateMovie);
router.delete('/:id', movieController.deleteMovie);

module.exports = router;
