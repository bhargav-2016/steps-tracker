const mongoose = require('mongoose');

const StepSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: String, // Storing as YYYY-MM-DD string
    required: true,
  },
  steps: {
    type: Number,
    required: true,
  },
  note: {
    type: String,
    trim: true,
  },
}, {
  timestamps: true, // Adds createdAt and updatedAt timestamps
});

// Prevent a user from having multiple entries for the same date
StepSchema.index({ user: 1, date: 1 }, { unique: true });

const Step = mongoose.model('Step', StepSchema);
module.exports = Step;
