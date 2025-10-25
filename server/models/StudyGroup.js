const mongoose = require('mongoose');

const studyGroupSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  course: {
    type: String,
    required: true
  },
  members: [{
    name: String,
    email: String,
    role: {
      type: String,
      enum: ['admin', 'member'],
      default: 'member'
    }
  }],
  meetingSchedule: {
    day: String,
    time: String,
    location: String
  },
  topics: [String],
  active: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('StudyGroup', studyGroupSchema);