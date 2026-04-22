const Course = require('../models/Course');

// @desc    Get all courses
// @route   GET /api/courses
exports.getCourses = async (req, res) => {
    try {
        const courses = await Course.find().populate('instructor', 'name');
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Create a course (Admin only)
// @route   POST /api/courses
exports.createCourse = async (req, res) => {
    try {
        const { title, description, category, thumbnail } = req.body;
        const course = new Course({
            title,
            description,
            category,
            thumbnail,
            instructor: req.user._id
        });
        const createdCourse = await course.save();
        res.status(201).json(createdCourse);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update a course (Admin only)
// @route   PUT /api/courses/:id
exports.updateCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (course) {
            course.title = req.body.title || course.title;
            course.description = req.body.description || course.description;
            course.category = req.body.category || course.category;
            course.thumbnail = req.body.thumbnail || course.thumbnail;

            const updatedCourse = await course.save();
            res.json(updatedCourse);
        } else {
            res.status(404).json({ message: 'Course not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Delete a course (Admin only)
// @route   DELETE /api/courses/:id
exports.deleteCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (course) {
            await course.deleteOne();
            res.json({ message: 'Course removed' });
        } else {
            res.status(404).json({ message: 'Course not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};