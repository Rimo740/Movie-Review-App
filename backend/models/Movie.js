// models/Movie.js
const mongoose = require('mongoose');

const MovieSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true },
  year: { type: Number },
  genre: { type: String, default: '' },
  description: { type: String, default: '' },
  director: { type: String, default: '' },
  posterUrl: { type: String, default: '' }
}, { timestamps: true });

// Optional: virtual for reviews count or avg rating (we compute in controller)
module.exports = mongoose.model('Movie', MovieSchema);
