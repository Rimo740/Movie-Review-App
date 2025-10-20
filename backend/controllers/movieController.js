// controllers/movieController.js
const Movie = require('../models/Movie');
const Review = require('../models/Review');
const { validationResult } = require('express-validator');

exports.getMovies = async (req, res, next) => {
  try {
    const { q, genre } = req.query;
    const filter = {};
    if (q) {
      const re = new RegExp(q, 'i');
      filter.$or = [{ title: re }, { director: re }, { description: re }];
    }
    if (genre) filter.genre = genre;
    const movies = await Movie.find(filter).sort({ createdAt: -1 });
    res.json(movies);
  } catch (err) {
    next(err);
  }
};

exports.getMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });

    // populate reviews and compute average rating
    const reviews = await Review.find({ movie: movie._id }).sort({ createdAt: -1 });
    let avgRating = null;
    if (reviews.length > 0) {
      const sum = reviews.reduce((s, r) => s + (r.rating || 0), 0);
      avgRating = sum / reviews.length;
    }
    res.json({ movie, reviews, averageRating: avgRating, reviewsCount: reviews.length });
  } catch (err) {
    next(err);
  }
};

exports.createMovie = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { title, year, genre, description, director, posterUrl } = req.body;
    const movie = new Movie({ title, year, genre, description, director, posterUrl });
    const saved = await movie.save();
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
};

exports.updateMovie = async (req, res, next) => {
  try {
    const updates = req.body;
    const movie = await Movie.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    res.json(movie);
  } catch (err) {
    next(err);
  }
};

exports.deleteMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });

    // delete related reviews
    await Review.deleteMany({ movie: req.params.id });
    res.json({ message: 'Movie and its reviews deleted' });
  } catch (err) {
    next(err);
  }
};
