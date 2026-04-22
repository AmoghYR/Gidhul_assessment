const Enrollment = require('../models/Enrollment');

// @desc    Enroll a student in a course
// @route   POST /api/enrollments
exports.enroll = async (req, res) => {
    try {
        const { courseId } = req.body;

        // Check if the student is already enrolled in this specific course
        const alreadyEnrolled = await Enrollment.findOne({
            student: req.user._id,
            course: courseId
        });

        if (alreadyEnrolled) {
            return res.status(400).json({ message: 'You are already enrolled in this course' });
        }

        const enrollment = new Enrollment({
            student: req.user._id,
            course: courseId
        });

        const createdEnrollment = await enrollment.save();
        res.status(201).json(createdEnrollment);
    } catch (error) {
        res.status(500).json({ message: 'Server error while enrolling', error: error.message });
    }
};

// @desc    Get logged in student's enrollments
// @route   GET /api/enrollments
exports.getMyEnrollments = async (req, res) => {
    try {
        // Find enrollments for this user and populate the actual course data so the frontend can display it
        const enrollments = await Enrollment.find({ student: req.user._id })
            .populate('course', 'title description category thumbnail');
        
        res.json(enrollments);
    } catch (error) {
        res.status(500).json({ message: 'Server error fetching enrollments', error: error.message });
    }
};