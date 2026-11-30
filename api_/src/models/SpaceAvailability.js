const mongoose = require('mongoose');
const applyJson = require('../utils/jsonPlugin');

const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/; // HH:mm

const availabilitySchema = new mongoose.Schema(
  {
    space_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Space', required: true },
    day_of_week: { type: Number, required: true, min: 0, max: 6 }, // 0 = domingo
    start_time: { type: String, required: true, match: timeRegex },
    end_time: { type: String, required: true, match: timeRegex },
    is_external_allowed: { type: Boolean, default: false },
  },
  { collection: 'disponibilidades' }
);
applyJson(availabilitySchema);

module.exports = mongoose.model('SpaceAvailability', availabilitySchema);
