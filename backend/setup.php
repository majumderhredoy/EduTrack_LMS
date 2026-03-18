<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

$host = '127.0.0.1';
$user = 'root';
$pass = ''; // default wamp/xampp password

// Connect to mysql without DB selected first to create DB
$conn = new mysqli($host, $user, $pass);
if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}

// Create database if not exists
$sql = "CREATE DATABASE IF NOT EXISTS edutrack";
if ($conn->query($sql) === TRUE) {
    // Select DB
    $conn->select_db("edutrack");
    
    // Create users table
    $sql_users = "CREATE TABLE IF NOT EXISTS users (
        id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role ENUM('student', 'instructor', 'admin') DEFAULT 'student',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )";
    $conn->query($sql_users);
    
    // Create categories table
    $sql_cats = "CREATE TABLE IF NOT EXISTS categories (
        id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        slug VARCHAR(100) NOT NULL
    )";
    $conn->query($sql_cats);

    // Create courses table
    $sql_courses = "CREATE TABLE IF NOT EXISTS courses (
        id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        instructor VARCHAR(100) NOT NULL,
        instructor_id INT(6) UNSIGNED,
        instructor_bio TEXT,
        price DECIMAL(10,2) NOT NULL,
        rating DECIMAL(3,1) NOT NULL DEFAULT 4.5,
        reviews INT(6) NOT NULL DEFAULT 0,
        bestseller BOOLEAN NOT NULL DEFAULT 0,
        image_url VARCHAR(255) NOT NULL,
        category_id INT(6) UNSIGNED,
        is_approved ENUM('pending', 'approved', 'rejected') DEFAULT 'approved',
        is_published BOOLEAN DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (category_id) REFERENCES categories(id)
    )";
    $conn->query($sql_courses);
    
    // Create sections table
    $sql_sections = "CREATE TABLE IF NOT EXISTS sections (
        id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        course_id INT(6) UNSIGNED NOT NULL,
        title VARCHAR(255) NOT NULL,
        order_index INT(6) DEFAULT 0,
        FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
    )";
    $conn->query($sql_sections);

    // Create videos table
    $sql_videos = "CREATE TABLE IF NOT EXISTS videos (
        id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        course_id INT(6) UNSIGNED NOT NULL,
        section_id INT(6) UNSIGNED,
        title VARCHAR(255) NOT NULL,
        video_url VARCHAR(255) NOT NULL,
        thumbnail_url VARCHAR(255),
        duration VARCHAR(20),
        order_index INT(6) DEFAULT 0,
        FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
        FOREIGN KEY (section_id) REFERENCES sections(id) ON DELETE SET NULL
    )";
    $conn->query($sql_videos);

    // Create enrollments table
    $sql_enroll = "CREATE TABLE IF NOT EXISTS enrollments (
        id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        user_id INT(6) UNSIGNED NOT NULL,
        course_id INT(6) UNSIGNED NOT NULL,
        payment_status ENUM('pending', 'paid', 'failed') DEFAULT 'paid',
        transaction_id VARCHAR(100),
        amount DECIMAL(10,2),
        enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY user_course (user_id, course_id),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
    )";
    $conn->query($sql_enroll);

    // Create cart table
    $sql_cart = "CREATE TABLE IF NOT EXISTS cart (
        id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        user_id INT(6) UNSIGNED NOT NULL,
        course_id INT(6) UNSIGNED NOT NULL,
        added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY user_course_cart (user_id, course_id),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
    )";
    $conn->query($sql_cart);

    // Create quizzes table
    $sql_quizzes = "CREATE TABLE IF NOT EXISTS quizzes (
        id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        course_id INT(6) UNSIGNED NOT NULL,
        section_id INT(6) UNSIGNED,
        title VARCHAR(255) NOT NULL,
        questions JSON NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
        FOREIGN KEY (section_id) REFERENCES sections(id) ON DELETE SET NULL
    )";
    $conn->query($sql_quizzes);

    // Create assignments table
    $sql_assignments = "CREATE TABLE IF NOT EXISTS assignments (
        id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        course_id INT(6) UNSIGNED NOT NULL,
        section_id INT(6) UNSIGNED,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        deadline DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
        FOREIGN KEY (section_id) REFERENCES sections(id) ON DELETE SET NULL
    )";
    $conn->query($sql_assignments);

    // Check if categories are empty
    $res = $conn->query("SELECT COUNT(*) as count FROM categories");
    $row = $res->fetch_assoc();
    if ($row['count'] == 0) {
        $conn->query("INSERT INTO categories (name, slug) VALUES 
            ('Development', 'development'),
            ('Business', 'business'),
            ('Finance & Accounting', 'finance'),
            ('IT & Software', 'it-software'),
            ('Design', 'design')
        ");
        
        $conn->query("INSERT INTO courses (title, instructor, price, rating, reviews, bestseller, image_url, category_id) VALUES 
            ('2024 Complete Python Bootcamp From Zero to Hero in Python', 'Jose Portilla', 64.99, 4.6, 485000, 1, 'https://images.unsplash.com/photo-1526379095098-d400fd0bfce8?q=80&w=800&auto=format&fit=crop', 1),
            ('The Web Developer Bootcamp 2024', 'Colt Steele', 74.99, 4.7, 510000, 1, 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop', 1),
            ('Machine Learning A-Z: AI, Python & R', 'Kirill Eremenko', 89.99, 4.5, 175000, 1, 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=800&auto=format&fit=crop', 1),
            ('The Complete Financial Analyst Course 2024', '365 Careers', 69.99, 4.6, 210000, 0, 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=800&auto=format&fit=crop', 3),
            ('Graphic Design Masterclass - Learn GREAT Design', 'Lindsay Marsh', 54.99, 4.7, 98000, 1, 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop', 5),
            ('Digital Marketing Masterclass: Get Your First 1,000 Customers', 'Evan Kimbrell', 49.99, 4.5, 76000, 0, 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop', 2),
            ('AWS Certified Solutions Architect - Associate 2024', 'Stephane Maarek', 79.99, 4.7, 320000, 1, 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop', 4),
            ('Ultimate AWS Certified Developer Associate 2024', 'Stephane Maarek', 79.99, 4.7, 185000, 0, 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop', 4)
        ");
    }
    
    echo json_encode(["status" => "Database Setup Complete"]);
} else {
    echo json_encode(["error" => "Error creating database: " . $conn->error]);
}
$conn->close();
?>
