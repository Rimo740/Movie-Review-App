// routes/reviews.js
const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const reviewController = require('../controllers/reviewController');

// For creating a review (movieId path param)
const createValidation = [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be 1-5'),
  body('reviewerName').optional().isLength({ max: 100 }).withMessage('Name too long'),
  body('comment').optional().isLength({ max: 1000 }).withMessage('Comment too long')
];

router.get('/movie/:movieId', reviewController.getReviewsByMovie);
router.post('/movie/:movieId', createValidation, reviewController.createReview);

// update/delete by review id
router.put('/:id', reviewController.updateReview);
router.delete('/:id', reviewController.deleteReview);

module.exports = router;
