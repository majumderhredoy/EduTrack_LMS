# EduTrack LMS - Modern Learning Management System

A comprehensive Learning Management System built with the MERN stack (MongoDB, Express, React, Node.js).

## 🚀 Features

### For Everyone
- **Dark Mode UI**: Professional, high-contrast dark theme.
- **Responsive Design**: Works perfectly on Mobile, Tablet, and Desktop.
- **Public Course Catalog**: Browse and search courses with filtering and sorting.

### For Students
- **Course Preview**: Watch the first video of any course for free.
- **Secure Enrollment**: Simulated checkout and free enrollment for $0 courses.
- **Learning Experience**: dedicated playground for watching lessons, marking progress, and accessing resources.
- **Personal Dashboard**: Track your enrolled courses and overall progress.

### For Instructors
- **Course Creation & Management**: Dedicated dashboard to build and update courses.
- **Content Pipeline**: Upload videos (YouTube/Direct), add quizzes, and assignments.
- **Sales Tracking**: Monitor student enrollments and revenue.

### For Admins
- **Control Center**: Oversee the entire platform.
- **Moderation Queue**: Approve or reject new courses before they go live.
- **Featured Selection**: Highlight the best courses on the homepage.
- **User Management**: Manage roles and verify/suspend users.

## 🛠️ Tech Stack

- **Frontend**: React.js, Tailwind CSS, Zustand, Axios, Lucide Icons, React Player.
- **Backend**: Node.js, Express, MongoDB, JWT, Multer.

## 🏁 Getting Started

### 1. Prerequisites
- Node.js installed.
- MongoDB running locally or a MongoDB Atlas URI.

### 2. Environment Setup
Create a `.env` file in the `backend` folder:
```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

### 3. Installation
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 4. Running the App
```bash
# Start backend (from backend folder)
npm run dev

# Start frontend (from frontend folder)
npm run dev
```

## 📂 Project Structure
- `/backend`: Express API, Mongoose models, and storage.
- `/frontend`: React application, components, and state management.
- `/uploads`: Storage path for course assets (thumbnails, lessons).

---
Developed as a premium coding showcase for EduTrack LMS.
