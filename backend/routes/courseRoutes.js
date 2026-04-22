const express = require('express');
const router = express.Router();
const { getCourses, createCourse, updateCourse, deleteCourse } = require('../controllers/courseController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
    .get(getCourses) // Anyone can view courses
    .post(protect, admin, createCourse); // Only Admin can create

router.route('/:id')
    .put(protect, admin, updateCourse) // Only Admin can update
    .delete(protect, admin, deleteCourse); // Only Admin can delete

module.exports = router;