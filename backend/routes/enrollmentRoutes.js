const express = require('express');
const router = express.Router();
const { enroll, getMyEnrollments } = require('../controllers/enrollmentController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, enroll)           // Protect ensures req.user is available
    .get(protect, getMyEnrollments);

module.exports = router;