const mongoose = require('mongoose');
const applyJson = require('../utils/jsonPlugin');

const bookingSchema = new mongoose.Schema(
  {
    space_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Space', required: true },
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    start_datetime: { type: Date, required: true },
    end_datetime: { type: Date, required: true },
    status: {
      type: String,
      enum: ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'],
      default: 'PENDING',
    },
    rejection_reason: { type: String, trim: true },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: false }, collection: 'reservas' }
);
applyJson(bookingSchema);

module.exports = mongoose.model('Booking', bookingSchema);
