const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const { protect, admin } = require('../middleware/authMiddleware');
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
                catch (e) { resolve({}); }
            });
        }).on('error', (err) => resolve({}));
    });
};

// All routes require admin
router.use(protect, admin);

// @GET /api/admin/stats
router.get('/stats', asyncHandler(async (req, res) => {
    const stats = await fetchFromPHP('getAdminStats');
    res.json(stats);
}));

// @GET /api/admin/users
router.get('/users', asyncHandler(async (req, res) => {
    // For now, partial implementation or empty if PHP bridge for users isn't ready
    res.json({ users: [], total: 0 });
}));

// @GET /api/admin/courses
router.get('/courses', asyncHandler(async (req, res) => {
    const courses = await fetchFromPHP('getCourses');
    const mapped = courses.map(c => ({
        _id: c.id,
        title: c.title,
        instructor: { name: c.instructor, email: '' },
        isApproved: c.isApproved || 'approved',
        price: parseFloat(c.price)
    }));
    res.json({ courses: mapped, total: mapped.length });
}));

// @GET /api/admin/enrollments
router.get('/enrollments', asyncHandler(async (req, res) => {
    const enrollments = await fetchFromPHP('getAllEnrollments');
    const mapped = enrollments.map(enr => ({
        _id: enr.id,
        student: { name: enr.user_name, email: enr.user_email },
        course: { title: enr.course_title },
        amount: enr.amount,
        transactionId: enr.transaction_id,
        paymentMethod: enr.payment_method,
        status: enr.payment_status,
        enrolledAt: enr.enrolled_at
    }));
    res.json(mapped);
}));

// @PUT /api/admin/enrollments/:id/verify
router.put('/enrollments/:id/verify', asyncHandler(async (req, res) => {
    const result = await fetchFromPHP_POST('updateEnrollmentStatus', { id: req.params.id, status: 'paid' });
    res.json(result);
}));

// @PUT /api/admin/enrollments/:id/reject
router.put('/enrollments/:id/reject', asyncHandler(async (req, res) => {
    const result = await fetchFromPHP_POST('updateEnrollmentStatus', { id: req.params.id, status: 'rejected' });
    res.json(result);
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
                'Content-Length': data.length
            }
        };
        const req = http.request(url, options, (res) => {
            let resData = '';
            res.on('data', (chunk) => resData += chunk);
            res.on('end', () => {
                try { resolve(JSON.parse(resData)); }
                catch (e) { resolve({ status: 'error', message: 'PHP parse error' }); }
            });
        });
        req.on('error', (err) => resolve({ status: 'error', message: err.message }));
        req.write(data);
        req.end();
    });
};

module.exports = router;
