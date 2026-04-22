const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    thumbnail: {
        type: String, // We'll store a URL to an image here
        default: 'https://via.placeholder.com/150'
    },
    instructor: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User' // Links the course to the Admin who created it
    }
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);