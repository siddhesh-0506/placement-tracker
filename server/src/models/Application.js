const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, 'Company is required'],
      trim: true,
      maxlength: [100, 'Company must be at most 100 characters']
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
      maxlength: [100, 'Role must be at most 100 characters']
    },
    status: {
      type: String,
      enum: ['Wishlist', 'Applied', 'Online Assessment', 'Interview', 'Offer', 'Rejected'],
      default: 'Applied'
    },
    appliedDate: {
      type: Date,
      default: Date.now
    },
    deadline: {
      type: Date
    },
    location: {
      type: String
    },
    link: {
      type: String,
      validate: {
        validator: (value) => {
          if (!value) return true;
          try {
            const url = new URL(value);
            return url.protocol === 'http:' || url.protocol === 'https:';
          } catch (err) {
            return false;
          }
        },
        message: 'Link must be a valid http:// or https:// URL'
      }
    },
    notes: {
      type: String,
      maxlength: [1000, 'Notes must be at most 1000 characters']
    }
  },
  {
    timestamps: true
  }
);

const Application = mongoose.model('Application', applicationSchema);

module.exports = Application;
