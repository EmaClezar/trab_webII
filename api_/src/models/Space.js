const mongoose = require('mongoose');
const applyJson = require('../utils/jsonPlugin');

const spaceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    type: { type: String, enum: ['COWORKING', 'LAB', 'MEETING_ROOM'], required: true },
    capacity: { type: Number, required: true, min: 1 },
    description: { type: String, trim: true },
    is_active: { type: Boolean, default: true },
  },
  { collection: 'espacos' }
);
applyJson(spaceSchema);

module.exports = mongoose.model('Space', spaceSchema);
