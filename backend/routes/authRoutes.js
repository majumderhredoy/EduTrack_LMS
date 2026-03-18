const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const { protect } = require('../middleware/authMiddleware');
const http = require('http');

const generateToken = (id, role = 'student', name = '') => {
    return jwt.sign({ id, role, name }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// Helper for PHP bridge
const fetchFromPHP = (action, method = 'GET', body = null) => {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: '127.0.0.1',
            path: `/EduTrack%20LMS/backend/api.php?action=${action}`,
            method: method,
            headers: { 'Content-Type': 'application/json' }
        };
        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try { resolve(JSON.parse(data)); }
                catch (e) { resolve({ status: 'error', message: 'Database internal error' }); }
            });
        });
        req.on('error', (err) => resolve({ status: 'error', message: 'Database unreachable' }));
        if (body) req.write(JSON.stringify(body));
        req.end();
    });
};

// @POST /api/auth/register
router.post('/register', asyncHandler(async (req, res) => {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Please fill all fields' });
    }
    const result = await fetchFromPHP('signup', 'POST', { name, email, password, role });
    if (result.status === 'success') {
        const user = result.user;
        return res.status(201).json({
            _id: user.id, name: user.name, email: user.email,
            role: user.role, token: generateToken(user.id, user.role, user.name)
        });
    }
    return res.status(400).json({ message: result.message || 'Registration failed' });
}));

// @POST /api/auth/login
router.post('/login', asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const result = await fetchFromPHP('login', 'POST', { email, password });
    if (result.status === 'success') {
        const user = result.user;
        return res.json({
            _id: user.id, name: user.name, email: user.email,
            role: user.role, token: generateToken(user.id, user.role, user.name)
        });
    }
    return res.status(401).json({ message: result.message || 'Invalid email or password' });
}));

// @GET /api/auth/me
router.get('/me', protect, asyncHandler(async (req, res) => {
    // Return basic info from the token for now since we're using a bridge
    res.json({
        _id: req.user._id,
        name: req.user.name,
        role: req.user.role,
        enrolledCourses: [] // Enrolled courses will be fetched by enrollmentRoutes
    });
}));

// @PUT /api/auth/profile
router.put('/profile', protect, asyncHandler(async (req, res) => {
    res.status(400).json({ message: 'Profile editing is handled by the admin panel' });
}));

module.exports = router;
