const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const { protect } = require('../middleware/authMiddleware');
const http = require('http');

// PHP bridge helper
const php = (action, method = 'GET', body = null) => new Promise((resolve) => {
    const options = {
        hostname: '127.0.0.1',
        path: `/EduTrack%20LMS/backend/api.php?action=${action}`,
        method,
        headers: { 'Content-Type': 'application/json' }
    };
    const req = http.request(options, (res) => {
        let data = '';
        res.on('data', c => data += c);
        res.on('end', () => { try { resolve(JSON.parse(data)); } catch { resolve([]); } });
    });
    req.on('error', () => resolve([]));
    if (body) req.write(JSON.stringify(body));
    req.end();
});

// @GET /api/reviews/:courseId  — public, anyone can read
router.get('/:courseId', asyncHandler(async (req, res) => {
    const reviews = await php(`getReviews&course_id=${req.params.courseId}`);
    res.json(Array.isArray(reviews) ? reviews : []);
}));

// @POST /api/reviews/:courseId — enrolled students only
router.post('/:courseId', protect, asyncHandler(async (req, res) => {
    const { rating, comment } = req.body;
    if (!comment?.trim()) return res.status(400).json({ message: 'Comment is required.' });
    if (!rating || rating < 1 || rating > 5) return res.status(400).json({ message: 'Rating must be 1–5.' });

    // Verify enrollment
    const enrollments = await php(`getEnrollments&user_id=${req.user._id}`);
    const enrolled = Array.isArray(enrollments) &&
        enrollments.some(e => String(e.course_id) === String(req.params.courseId) && e.payment_status === 'paid');

    if (!enrolled && req.user.role !== 'admin' && req.user.role !== 'instructor') {
        return res.status(403).json({ message: 'Only enrolled students can leave a review.' });
    }

    const result = await php('addReview', 'POST', {
        course_id: req.params.courseId,
        user_id:   req.user._id,
        user_name: req.user.name,
        rating:    Number(rating),
        comment:   comment.trim(),
    });

    if (result.status === 'success') {
        res.status(201).json({ message: 'Review submitted successfully!' });
    } else {
        res.status(500).json({ message: result.message || 'Failed to submit review.' });
    }
}));

// @DELETE /api/reviews/:reviewId — own review or admin
router.delete('/:reviewId', protect, asyncHandler(async (req, res) => {
    const userId = req.user.role === 'admin' ? 0 : req.user._id;
    const result = await php('deleteReview', 'POST', {
        id: req.params.reviewId,
        user_id: userId,
    });
    if (result.status === 'success') {
        res.json({ message: 'Review deleted.' });
    } else {
        res.status(403).json({ message: result.message || 'Unable to delete review.' });
    }
}));

module.exports = router;
