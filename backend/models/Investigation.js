const mongoose = require('mongoose');

const investigationSchema = new mongoose.Schema(
  {
    fileName: {
      type: String,
      required: true
    },

    fileSize: {
      type: Number,
      required: true
    },
    user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
},

    summary: {
      totalLines: {
        type: Number,
        default: 0
      },
      parsedLines: {
        type: Number,
        default: 0
      },
      unparsedLines: {
        type: Number,
        default: 0
      },
      severity: {
        type: String,
        enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
        default: 'LOW'
      }
    },

    levelCounts: {
      type: Map,
      of: Number,
      default: {}
    },

    errorGroups: {
      type: [mongoose.Schema.Types.Mixed],
      default: []
    },

    aiAnalysis: {
      type: mongoose.Schema.Types.Mixed,
      default: null
    }
  },
  {
    timestamps: true
  }
);

const Investigation = mongoose.model(
  'Investigation',
  investigationSchema
);

module.exports = Investigation;