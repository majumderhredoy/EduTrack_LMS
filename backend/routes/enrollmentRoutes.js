const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const { protect } = require('../middleware/authMiddleware');
const http = require('http');

// Helper for PHP bridge
const fetchFromPHP = (action) => {
    return new Promise((resolve, reject) => {
        const url = `http://127.0.0.1/EduTrack%20LMS/backend/api.php?action=${action}`;
        http.get(url, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try { resolve(JSON.parse(data)); }
                catch (e) { resolve([]); }
            });
        }).on('error', (err) => resolve([]));
    });
};

// @GET /api/enrollments/my - Get my enrolled courses
router.get('/my', protect, asyncHandler(async (req, res) => {
    const enrollments = await fetchFromPHP(`getEnrollments&user_id=${req.user._id}`);
    const mapped = enrollments.map(e => ({
        _id: e.id,
        course: {
            _id: e.course_id,
            title: e.title,
            thumbnail: e.image_url,
            instructor: { name: e.instructor }
        },
        enrolledAt: e.enrolled_at
    }));
    return res.json(mapped);
}));

// @GET /api/enrollments/check/:courseId - Check if enrolled
router.get('/check/:courseId', protect, asyncHandler(async (req, res) => {
    const enrollments = await fetchFromPHP(`getEnrollments&user_id=${req.user._id}`);
    const enrollment = enrollments.find(e => e.course_id == req.params.courseId);
    res.json({ isEnrolled: !!enrollment, enrollment: enrollment || null });
}));

// @POST /api/enrollments/purchase - Order a course (Manual Payment)
router.post('/purchase', protect, asyncHandler(async (req, res) => {
    const { courseId, paymentMethod, transactionId } = req.body;
    
    // Fetch course to get price
    const courseRes = await fetchFromPHP(`getCourseDetails&id=${courseId}`);
    if (!courseRes || courseRes.error) {
        return res.status(404).json({ message: 'Course not found' });
    }

    const price = parseFloat(courseRes.price);

    const result = await fetchFromPHP_POST('enroll', {
        user_id: req.user._id,
        course_id: courseId,
        payment_status: 'pending',
        transaction_id: transactionId,
        amount: price,
        payment_method: paymentMethod
    });

    if (result.status === 'success') {
        res.status(201).json({ message: 'Enrollment pending verification' });
    } else {
        res.status(500).json({ message: result.message || 'Enrollment failed' });
    }
}));

// Helper for PHP POST bridge
const fetchFromPHP_POST = (action, body) => {
    return new Promise((resolve, reject) => {
        const url = `http://127.0.0.1/EduTrack%20LMS/backend/api.php?action=${action}`;
        const data = JSON.stringify(body);
        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(data)
            }
        };
        const r = http.request(url, options, (res) => {
            let resData = '';
            res.on('data', (chunk) => resData += chunk);
            res.on('end', () => {
                try { resolve(JSON.parse(resData)); }
                catch (e) { resolve({ status: 'error', message: 'PHP parse error' }); }
            });
        });
        r.on('error', (err) => resolve({ status: 'error', message: err.message }));
        r.write(data);
        r.end();
    });
};

module.exports = router;
