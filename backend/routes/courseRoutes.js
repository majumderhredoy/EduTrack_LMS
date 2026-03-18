const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const { protect, instructor, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const http = require('http');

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

// @GET /api/courses - Get all approved courses (public)
router.get('/', asyncHandler(async (req, res) => {
    const { category } = req.query;
    let action = 'getCourses';
    if (category) {
        action += `&category=${encodeURIComponent(category)}`;
    }
    
    const courses = await fetchFromPHP(action);
    const mapped = courses.map(c => ({
        _id: c.id,
        title: c.title,
        description: c.description,
        price: parseFloat(c.price),
        thumbnail: c.image_url,
        category: c.category_name,
        instructor: { name: c.instructor },
        rating: parseFloat(c.rating),
        totalEnrollments: parseInt(c.reviews),
        isApproved: c.isApproved || 'approved',
        isPublished: c.isPublished !== undefined ? c.isPublished : true
    }));
    return res.json({ courses: mapped, total: mapped.length, pages: 1, page: 1 });
}));

// @GET /api/courses/featured
router.get('/featured', asyncHandler(async (req, res) => {
    const courses = await fetchFromPHP('getFeaturedCourses');
    const mapped = courses.map(c => ({
        _id: c.id,
        title: c.title,
        price: parseFloat(c.price),
        thumbnail: c.image_url,
        category: c.category_name,
        instructor: { name: c.instructor },
        rating: parseFloat(c.rating),
        totalEnrollments: parseInt(c.reviews)
    }));
    res.json(mapped);
}));

router.get('/my-courses', protect, instructor, asyncHandler(async (req, res) => {
    // Return all courses so any instructor can manage any course as requested by the user
    // Using &all=1 to bypass instructor check in api.php
    const courses = await fetchFromPHP(`getMyCourses&all=1`);
    
    const mapped = courses.map(c => ({
        _id: c.id,
        title: c.title,
        price: parseFloat(c.price),
        thumbnail: c.image_url,
        category: c.category_name,
        instructor: { name: c.instructor },
        totalEnrollments: parseInt(c.totalEnrollments || 0),
        revenue: parseFloat(c.revenue || 0),
        rating: parseFloat(c.rating || 0),
        isApproved: c.is_approved || 'approved'
    }));
    return res.json(mapped);
}));

// @POST /api/courses - Create course (instructor)
router.post('/', protect, instructor, upload.single('thumbnail'), asyncHandler(async (req, res) => {
    const { 
        title, description, shortDescription, price, discountPrice, 
        category, level, language, requirements, whatYouLearn 
    } = req.body;

    if (!title || !description || !price) {
        return res.status(400).json({ message: 'Please fill required fields' });
    }
    const thumbnailUrl = req.file
        ? `${req.protocol}://${req.get('host')}/uploads/thumbnails/${req.file.filename}`
        : req.body.thumbnailUrl || '';

    const phpResult = await fetchFromPHP('addCourse', 'POST', {
        title, 
        description, 
        shortDescription,
        price, 
        discountPrice,
        category,
        level,
        language,
        requirements,
        whatYouLearn,
        category_id: 1, // Default or lookup
        instructor_name: req.user.name,
        instructor_id: req.user.id || req.user._id,
        thumbnail: thumbnailUrl,
        isApproved: 'approved',
        isPublished: true
    });
    if (phpResult.status === 'success') {
        return res.status(201).json({ _id: phpResult.id, title, description, thumbnail: thumbnailUrl });
    }
    return res.status(500).json({ message: 'Failed to create course in database' });
}));

// @GET /api/courses/:id - Get single course (public)
router.get('/:id', asyncHandler(async (req, res) => {
    const id = req.params.id;
    const phpCourse = await fetchFromPHP(`getCourseDetails&id=${id}`);
    
    if (phpCourse && !phpCourse.error) {
        let isEnrolled = false;
        
        // Handle enrollment check via token
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            try {
                const jwt = require('jsonwebtoken');
                const token = req.headers.authorization.split(' ')[1];
                const decoded = jwt.verify(token, process.env.JWT_SECRET);
                
                // If instructor is the owner, they are effectively enrolled
                if (phpCourse.instructor === decoded.name || decoded.role === 'admin') {
                    isEnrolled = true;
                } else {
                    // Check enrollment in MySQL via PHP
                    const enrollments = await fetchFromPHP(`getEnrollments&user_id=${decoded.id}`);
                    if (Array.isArray(enrollments)) {
                        isEnrolled = enrollments.some(e => String(e.course_id) === String(id) && e.payment_status === 'paid');
                    }
                }
            } catch (e) {
                console.error('Enrollment check failed:', e.message);
            }
        }

        const course = {
            _id: phpCourse.id,
            title: phpCourse.title,
            description: phpCourse.description,
            price: parseFloat(phpCourse.price),
            rating: parseFloat(phpCourse.rating),
            totalRatings: parseInt(phpCourse.reviews),
            thumbnail: phpCourse.image_url,
            category: phpCourse.category_name,
            instructor: { name: phpCourse.instructor, bio: phpCourse.instructor_bio },
            lessons: (phpCourse.videos || []).map(v => ({
                _id: v.id,
                title: v.title,
                videoUrl: (v.order_index == 0 || isEnrolled) ? v.video_url : null,
                videoType: v.video_url?.includes('youtube.com') ? 'youtube' : 'upload',
                duration: v.duration,
                isFreePreview: v.order_index == 0
            })),
            isEnrolled: isEnrolled
        };
        return res.json(course);
    }
    res.status(404).json({ message: 'Course not found' });
}));

// @PUT /api/courses/:id - Update course
router.put('/:id', protect, instructor, upload.single('thumbnail'), asyncHandler(async (req, res) => {
    const { title, description, price, category_id, instructor_bio } = req.body;
    
    let thumbnailUrl = req.body.thumbnailUrl;
    if (req.file) {
        thumbnailUrl = `${req.protocol}://${req.get('host')}/uploads/thumbnails/${req.file.filename}`;
    }

    const phpResult = await fetchFromPHP('updateCourse', 'POST', {
        id: req.params.id,
        title,
        description,
        price,
        image_url: thumbnailUrl,
        category_id: category_id || 1,
        instructor: req.user.name,
        instructor_bio
    });

    if (phpResult.status === 'success') {
        return res.json({ message: 'Course updated' });
    }
    res.status(500).json({ message: 'Failed to update course' });
}));

// @DELETE /api/courses/:id - Delete course
router.delete('/:id', protect, instructor, asyncHandler(async (req, res) => {
    const phpResult = await fetchFromPHP('deleteCourse', 'POST', { id: req.params.id });
    if (phpResult.status === 'success') {
        return res.json({ message: 'Course deleted' });
    }
    res.status(500).json({ message: 'Failed to delete course' });
}));

module.exports = router;
