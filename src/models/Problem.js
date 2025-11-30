const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Problem title is required'],
    unique: true,
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Problem description is required']
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    required: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  examples: [{
    input: String,
    output: String,
    explanation: String
  }],
  constraints: [String],
  testCases: [{
    input: String,
    expectedOutput: String,
    isHidden: {
      type: Boolean,
      default: false
    }
  }],
  starterCode: {
    javascript: String,
    python: String,
    cpp: String,
    java: String
  },
  acceptance: {
    type: Number,
    default: 0
  },
  submissions: {
    type: Number,
    default: 0
  },
  points: {
    type: Number,
    default: function() {
      if (this.difficulty === 'Easy') return 10;
      if (this.difficulty === 'Medium') return 20;
      if (this.difficulty === 'Hard') return 30;
      return 10;
    }
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Calculate acceptance rate (acceptance field already stores accepted count)
problemSchema.virtual('acceptanceRate').get(function() {
  if (this.submissions === 0) return 0;
  return Math.round((this.acceptance / this.submissions) * 100);
});

module.exports = mongoose.model('Problem', problemSchema);