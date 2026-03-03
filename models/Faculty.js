import mongoose from 'mongoose';

const slotSchema = new mongoose.Schema({
  period: {
    type: Number,
    required: true,
    min: 1,
    max: 11
  },
  time: {
    type: String,
    required: true,
    trim: true
  },
  subject: {
    type: String,
    required: true,
    trim: true
  },
  class: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: ['Theory', 'Lab', 'Break', 'L'],
    trim: true
  }
}, { _id: false });

const timetableSchema = new mongoose.Schema({
  day: {
    type: String,
    required: true,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    trim: true
  },
  allocated_shift: {
    type: String,
    required: true,
    trim: true
  },
  slots: [slotSchema]
}, { _id: false });

const facultySchema = new mongoose.Schema({
  faculty_name: {
    type: String,
    required: [true, 'Faculty name is required'],
    trim: true
  },
  faculty_designation: {
    type: String,
    required: [true, 'Faculty designation is required'],
    trim: true
  },
  contact: {
    type: String,
    trim: true,
    default: '',
    validate: {
      validator: function(v) {
        // Allow empty strings or valid 10-digit numbers
        return !v || v === '' || /^\d{10}$/.test(v);
      },
      message: props => `${props.value} is not a valid 10-digit phone number!`
    }
  },
  timetable: [timetableSchema]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better query performance
facultySchema.index({ faculty_name: 1 });
facultySchema.index({ contact: 1 });
facultySchema.index({ faculty_designation: 1 });

// Virtual for total classes per week
facultySchema.virtual('totalClassesPerWeek').get(function() {
  let total = 0;
  this.timetable.forEach(day => {
    day.slots.forEach(slot => {
      if (slot.type !== 'Break') {
        total++;
      }
    });
  });
  return total;
});

// Instance method to get timetable for a specific day
facultySchema.methods.getTimetableForDay = function(dayName) {
  return this.timetable.find(day => day.day === dayName);
};

// Static method to find faculty by name (case-insensitive)
facultySchema.statics.findByName = function(name) {
  return this.find({ 
    faculty_name: new RegExp(name, 'i') 
  });
};

// Static method to find faculty by designation
facultySchema.statics.findByDesignation = function(designation) {
  return this.find({ faculty_designation: designation });
};

const Faculty = mongoose.model('Faculty', facultySchema);

export default Faculty;
