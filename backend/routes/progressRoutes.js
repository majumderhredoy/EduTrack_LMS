const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const { protect } = require('../middleware/authMiddleware');

// @GET /api/progress/:courseId
router.get('/:courseId', protect, asyncHandler(async (req, res) => {
    // Return empty progress for now as bridge doesn't track it yet
    res.json({ completedLessons: [], progressPercent: 0 });
}));

// @POST /api/progress/:courseId/lesson/:lessonId - Mark lesson complete
router.post('/:courseId/lesson/:lessonId', protect, asyncHandler(async (req, res) => {
    res.json({ message: 'Progress tracked (MySQL Bridge placeholder)' });
}));

module.exports = router;
