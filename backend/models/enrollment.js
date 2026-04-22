const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Course'
    },
    // Prep for the Bonus Feature: Progress Tracking
    progress: {
        type: Number,
        default: 0 // Will represent a percentage (0 to 100)
    }
}, { timestamps: true });

module.exports = mongoose.model('Enrollment', enrollmentSchema);