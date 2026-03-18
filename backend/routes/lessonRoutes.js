const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const { protect, instructor } = require('../middleware/authMiddleware');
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
                catch (e) { resolve({ status: 'error', message: 'Database error' }); }
            });
        });
        req.on('error', (err) => resolve({ status: 'error', message: 'Database unreachable' }));
        if (body) req.write(JSON.stringify(body));
        req.end();
    });
};

// @POST /api/lessons - Add lesson to course
router.post('/', protect, instructor, upload.single('video'), asyncHandler(async (req, res) => {
    const { courseId, title, description, videoUrl, videoType, duration } = req.body;
    
    let finalVideoUrl = videoUrl || '';
    if (req.file) {
        finalVideoUrl = `${req.protocol}://${req.get('host')}/uploads/videos/${req.file.filename}`;
    }

    const phpResult = await fetchFromPHP('addVideo', 'POST', {
        course_id: courseId,
        title,
        video_url: finalVideoUrl,
        duration: duration || '0:00'
    });

    if (phpResult.status === 'success') {
        return res.status(201).json({ _id: phpResult.id, title, videoUrl: finalVideoUrl });
    }
    res.status(500).json({ message: 'Failed to add lesson to MySQL' });
}));

// @GET /api/lessons/course/:courseId - Get all lessons for a course
router.get('/course/:courseId', protect, asyncHandler(async (req, res) => {
    const phpCourse = await fetchFromPHP(`getCourseDetails&id=${req.params.courseId}`);
    const lessons = phpCourse.videos?.map(v => ({
        _id: v.id,
        title: v.title,
        videoUrl: v.video_url,
        duration: v.duration,
        isFreePreview: v.order_index == 0
    })) || [];
    res.json(lessons);
}));

// @PUT /api/lessons/:id - Update lesson
router.put('/:id', protect, instructor, upload.single('video'), asyncHandler(async (req, res) => {
    const { title, videoUrl, duration, order_index } = req.body;
    
    let finalVideoUrl = videoUrl;
    if (req.file) {
        finalVideoUrl = `${req.protocol}://${req.get('host')}/uploads/videos/${req.file.filename}`;
    }

    const phpResult = await fetchFromPHP('updateVideo', 'POST', {
        id: req.params.id,
        title,
        video_url: finalVideoUrl,
        duration,
        order_index
    });

    if (phpResult.status === 'success') {
        return res.json({ message: 'Lesson updated' });
    }
    res.status(500).json({ message: 'Failed to update lesson' });
}));

// @DELETE /api/lessons/:id - Delete lesson
router.delete('/:id', protect, instructor, asyncHandler(async (req, res) => {
    const phpResult = await fetchFromPHP('deleteVideo', 'POST', { id: req.params.id });
    if (phpResult.status === 'success') {
        return res.json({ message: 'Lesson deleted' });
    }
    res.status(500).json({ message: 'Failed to delete lesson' });
}));

module.exports = router;
