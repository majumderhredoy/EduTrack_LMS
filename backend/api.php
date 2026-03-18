<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$host = '127.0.0.1';
$user = 'root';
$pass = ''; // default wamp/xampp password
$dbname = 'edutrack';

$conn = new mysqli($host, $user, $pass, $dbname);
if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}

$action = isset($_GET['action']) ? $_GET['action'] : '';

switch ($action) {
    case 'addSection':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data) {
            $course_id = $conn->real_escape_string($data['course_id']);
            $title = $conn->real_escape_string($data['title']);
            $sql = "INSERT INTO sections (course_id, title) VALUES ('$course_id', '$title')";
            if($conn->query($sql) === TRUE) echo json_encode(["status" => "success", "id" => $conn->insert_id]);
            else echo json_encode(["status" => "error", "message" => $conn->error]);
        }
        break;

    case 'getSections':
        $course_id = $conn->real_escape_string($_GET['course_id']);
        $sql = "SELECT * FROM sections WHERE course_id = '$course_id' ORDER BY order_index ASC";
        $result = $conn->query($sql);
        $sections = [];
        while($row = $result->fetch_assoc()) { $sections[] = $row; }
        echo json_encode($sections);
        break;

    case 'deleteSection':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data && isset($data['id'])) {
            $id = $conn->real_escape_string($data['id']);
            $sql = "DELETE FROM sections WHERE id = $id";
            if($conn->query($sql) === TRUE) echo json_encode(["status" => "success"]);
            else echo json_encode(["status" => "error", "message" => $conn->error]);
        }
        break;
        
    case 'getCourses':
        $sql = "SELECT c.*, cat.name as category_name FROM courses c LEFT JOIN categories cat ON c.category_id = cat.id";
        $conditions = [];
        
        if (isset($_GET['featured']) && $_GET['featured'] == '1') {
            $conditions[] = "c.bestseller = 1";
        }
        
        if (isset($_GET['category']) && !empty($_GET['category'])) {
            $cat = $conn->real_escape_string($_GET['category']);
            $conditions[] = "(cat.name = '$cat' OR c.category_id = '$cat')";
        }

        if (!isset($_GET['admin']) || $_GET['admin'] != '1') {
            $conditions[] = "c.is_approved = 'approved' AND c.is_published = 1";
        }

        if (!empty($conditions)) {
            $sql .= " WHERE " . implode(" AND ", $conditions);
        }

        $result = $conn->query($sql);
        $courses = [];
        if ($result && $result->num_rows > 0) {
            while($row = $result->fetch_assoc()) {
                $row['price'] = (float)$row['price'];
                $row['rating'] = (float)$row['rating'];
                $row['reviews'] = (int)$row['reviews'];
                $row['bestseller'] = (bool)$row['bestseller'];
                $row['isApproved'] = $row['is_approved'] ?? 'approved';
                $row['isPublished'] = (bool)($row['is_published'] ?? true);
                $courses[] = $row;
            }
        }
        echo json_encode($courses);
        break;

    case 'getFeaturedCourses':
        $sql = "SELECT c.*, cat.name as category_name FROM courses c LEFT JOIN categories cat ON c.category_id = cat.id WHERE c.bestseller = 1 LIMIT 8";
        $result = $conn->query($sql);
        $courses = [];
        if ($result && $result->num_rows > 0) {
            while($row = $result->fetch_assoc()) {
                $row['price'] = (float)$row['price'];
                $row['rating'] = (float)$row['rating'];
                $row['reviews'] = (int)$row['reviews'];
                $courses[] = $row;
            }
        }
        echo json_encode($courses);
        break;

    case 'getMyCourses':
        $instructor = $conn->real_escape_string($_GET['instructor'] ?? '');
        $all = isset($_GET['all']) && $_GET['all'] == '1';
        $sql = "SELECT c.*, cat.name as category_name, 
                (SELECT COUNT(*) FROM enrollments WHERE course_id = c.id) as totalEnrollments,
                (SELECT SUM(amount) FROM enrollments WHERE course_id = c.id AND payment_status = 'paid') as revenue
                FROM courses c 
                LEFT JOIN categories cat ON c.category_id = cat.id";
        
        if (!$all) {
            $sql .= " WHERE c.instructor = '$instructor' OR c.instructor_id = '$instructor'";
        }
        $result = $conn->query($sql);
        $courses = [];
        if ($result && $result->num_rows > 0) {
            while($row = $result->fetch_assoc()) {
                $row['price'] = (float)$row['price'];
                $row['totalEnrollments'] = (int)$row['totalEnrollments'];
                $row['revenue'] = (float)($row['revenue'] ?? 0);
                $courses[] = $row;
            }
        }
        echo json_encode($courses);
        break;

    case 'getCategories':
        $sql = "SELECT * FROM categories";
        $result = $conn->query($sql);
        $categories = [];
        if ($result->num_rows > 0) {
            while($row = $result->fetch_assoc()) {
                $categories[] = $row;
            }
        }
        echo json_encode($categories);
        break;

    case 'addCourse':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data) {
            $title = $conn->real_escape_string($data['title']);
            $description = $conn->real_escape_string($data['description'] ?? '');
            $instructor = $conn->real_escape_string($data['instructor_name'] ?? $data['instructor'] ?? 'Instructor');
            $instructor_id = $conn->real_escape_string($data['instructor_id'] ?? 0);
            $instructor_bio = $conn->real_escape_string($data['instructor_bio'] ?? '');
            $short_description = $conn->real_escape_string($data['shortDescription'] ?? '');
            $price = $conn->real_escape_string($data['price']);
            $discount_price = $conn->real_escape_string($data['discountPrice'] ?? 0);
            $level = $conn->real_escape_string($data['level'] ?? 'Beginner');
            $language = $conn->real_escape_string($data['language'] ?? 'Bengali');
            $rating = 4.5;
            $reviews = 0;
            $bestseller = isset($data['bestseller']) ? ($data['bestseller'] ? 1 : 0) : 0;
            $image_url = $conn->real_escape_string($data['thumbnail'] ?? $data['image_url'] ?? '');
            $category_id = $conn->real_escape_string($data['category_id'] ?? 1);
            $is_approved = $conn->real_escape_string($data['isApproved'] ?? 'approved');
            $is_published = isset($data['isPublished']) ? ($data['isPublished'] ? 1 : 0) : 1;
            
            // Requirements and What You Learn as JSON strings
            $requirements = $conn->real_escape_string($data['requirements'] ?? '[]');
            $learning_points = $conn->real_escape_string($data['whatYouLearn'] ?? '[]');

            $sql = "INSERT INTO courses (title, description, short_description, instructor, instructor_id, instructor_bio, price, discount_price, level, language, rating, reviews, bestseller, image_url, category_id, is_approved, is_published, requirements, what_you_learn) 
                    VALUES ('$title', '$description', '$short_description', '$instructor', '$instructor_id', '$instructor_bio', '$price', '$discount_price', '$level', '$language', '$rating', '$reviews', '$bestseller', '$image_url', '$category_id', '$is_approved', '$is_published', '$requirements', '$learning_points')";
            
            if ($conn->query($sql) === TRUE) {
                echo json_encode(["status" => "success", "id" => $conn->insert_id]);
            } else {
                echo json_encode(["status" => "error", "message" => $conn->error]);
            }
        }
        break;
        
    case 'deleteCourse':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data && isset($data['id'])) {
            $id = $conn->real_escape_string($data['id']);
            $sql = "DELETE FROM courses WHERE id = $id";
            if ($conn->query($sql) === TRUE) {
                echo json_encode(["status" => "success"]);
            } else {
                echo json_encode(["status" => "error", "message" => $conn->error]);
            }
        }
        break;

    case 'updateCourse':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data && isset($data['id'])) {
            $id = $conn->real_escape_string($data['id']);
            $title = $conn->real_escape_string($data['title']);
            $description = $conn->real_escape_string($data['description'] ?? '');
            $short_description = $conn->real_escape_string($data['shortDescription'] ?? '');
            $instructor = $conn->real_escape_string($data['instructor'] ?? '');
            $instructor_bio = $conn->real_escape_string($data['instructor_bio'] ?? '');
            $price = $conn->real_escape_string($data['price']);
            $discount_price = $conn->real_escape_string($data['discountPrice'] ?? 0);
            $level = $conn->real_escape_string($data['level'] ?? 'Beginner');
            $language = $conn->real_escape_string($data['language'] ?? 'Bengali');
            $bestseller = isset($data['bestseller']) ? ($data['bestseller'] ? 1 : 0) : 0;
            $image_url = $conn->real_escape_string($data['image_url'] ?? $data['thumbnail'] ?? '');
            $category_id = $conn->real_escape_string($data['category_id'] ?? 1);
            $is_published = isset($data['isPublished']) ? ($data['isPublished'] ? 1 : 0) : 1;
            
            $requirements = $conn->real_escape_string($data['requirements'] ?? '[]');
            $learning_points = $conn->real_escape_string($data['whatYouLearn'] ?? '[]');

            $sql = "UPDATE courses SET 
                    title='$title', 
                    description='$description',
                    short_description='$short_description',
                    instructor='$instructor', 
                    instructor_bio='$instructor_bio',
                    price='$price', 
                    discount_price='$discount_price',
                    level='$level',
                    language='$language',
                    bestseller='$bestseller', 
                    image_url='$image_url', 
                    category_id='$category_id',
                    is_published='$is_published',
                    requirements='$requirements',
                    what_you_learn='$learning_points'
                    WHERE id = $id";
            
            if ($conn->query($sql) === TRUE) {
                echo json_encode(["status" => "success"]);
            } else {
                echo json_encode(["status" => "error", "message" => $conn->error]);
            }
        }
        break;

    case 'getCourseDetails':
        $id = $conn->real_escape_string($_GET['id']);
        $sql = "SELECT c.*, cat.name as category_name FROM courses c LEFT JOIN categories cat ON c.category_id = cat.id WHERE c.id = $id";
        $result = $conn->query($sql);
        if ($result->num_rows > 0) {
            $course = $result->fetch_assoc();
            
            // Get sections
            $s_sql = "SELECT * FROM sections WHERE course_id = $id ORDER BY order_index ASC";
            $s_result = $conn->query($s_sql);
            $sections = [];
            while($s_row = $s_result->fetch_assoc()) { $sections[] = $s_row; }
            $course['sections'] = $sections;

            // Get videos
            $v_sql = "SELECT * FROM videos WHERE course_id = $id ORDER BY order_index ASC";
            $v_result = $conn->query($v_sql);
            $videos = [];
            while($v_row = $v_result->fetch_assoc()) { $videos[] = $v_row; }
            $course['videos'] = $videos;

            // Get quizzes
            $q_sql = "SELECT * FROM quizzes WHERE course_id = $id";
            $q_result = $conn->query($q_sql);
            $quizzes = [];
            while($q_row = $q_result->fetch_assoc()) { 
                $q_row['questions'] = json_decode($q_row['questions']);
                $quizzes[] = $q_row; 
            }
            $course['quizzes'] = $quizzes;

            // Get assignments
            $a_sql = "SELECT * FROM assignments WHERE course_id = $id";
            $a_result = $conn->query($a_sql);
            $assignments = [];
            while($a_row = $a_result->fetch_assoc()) { $assignments[] = $a_row; }
            $course['assignments'] = $assignments;

            echo json_encode($course);
        } else {
            echo json_encode(["error" => "Course not found"]);
        }
        break;

    case 'uploadVideo':
        if (isset($_FILES['video'])) {
            $target_dir = "uploads/videos/";
            if (!file_exists($target_dir)) {
                mkdir($target_dir, 0777, true);
            }
            $file_extension = pathinfo($_FILES["video"]["name"], PATHINFO_EXTENSION);
            $new_filename = uniqid() . '.' . $file_extension;
            $target_file = $target_dir . $new_filename;
            
            if (move_uploaded_file($_FILES["video"]["tmp_name"], $target_file)) {
                $base_url = "http://localhost/EduTrack%20LMS/backend/";
                echo json_encode(["status" => "success", "url" => $base_url . $target_file]);
            } else {
                echo json_encode(["status" => "error", "message" => "Upload failed"]);
            }
        } else {
            echo json_encode(["status" => "error", "message" => "No file uploaded"]);
        }
        break;

    case 'addVideo':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data) {
            $course_id = $conn->real_escape_string($data['course_id']);
            $title = $conn->real_escape_string($data['title']);
            $video_url = $conn->real_escape_string($data['video_url']);
            $duration = $conn->real_escape_string($data['duration'] ?? '0:00');
            $order_index = $conn->real_escape_string($data['order_index'] ?? 0);
            
            $sql = "INSERT INTO videos (course_id, title, video_url, duration, order_index) 
                    VALUES ('$course_id', '$title', '$video_url', '$duration', '$order_index')";
            if ($conn->query($sql) === TRUE) {
                echo json_encode(["status" => "success", "id" => $conn->insert_id]);
            } else {
                echo json_encode(["status" => "error", "message" => $conn->error]);
            }
        }
        break;

    case 'deleteVideo':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data && isset($data['id'])) {
            $id = $conn->real_escape_string($data['id']);
            $sql = "DELETE FROM videos WHERE id = $id";
            if ($conn->query($sql) === TRUE) {
                echo json_encode(["status" => "success"]);
            } else {
                echo json_encode(["status" => "error", "message" => $conn->error]);
            }
        }
        break;

    case 'updateVideo':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data && isset($data['id'])) {
            $id = $conn->real_escape_string($data['id']);
            $title = $conn->real_escape_string($data['title']);
            $video_url = $conn->real_escape_string($data['video_url']);
            $duration = $conn->real_escape_string($data['duration'] ?? '0:00');
            $order_index = $conn->real_escape_string($data['order_index'] ?? 0);

            $sql = "UPDATE videos SET title='$title', video_url='$video_url', duration='$duration', order_index='$order_index' WHERE id = $id";
            if ($conn->query($sql) === TRUE) {
                echo json_encode(["status" => "success"]);
            } else {
                echo json_encode(["status" => "error", "message" => $conn->error]);
            }
        }
        break;

    case 'addToCart':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data && isset($data['user_id']) && isset($data['course_id'])) {
            $user_id = $conn->real_escape_string($data['user_id']);
            $course_id = $conn->real_escape_string($data['course_id']);
            $sql = "INSERT IGNORE INTO cart (user_id, course_id) VALUES ('$user_id', '$course_id')";
            if ($conn->query($sql) === TRUE) {
                echo json_encode(["status" => "success"]);
            } else {
                echo json_encode(["status" => "error", "message" => $conn->error]);
            }
        }
        break;

    case 'getCart':
        $user_id = $conn->real_escape_string($_GET['user_id']);
        $sql = "SELECT c.*, crs.title, crs.price, crs.image_url FROM cart c JOIN courses crs ON c.course_id = crs.id WHERE c.user_id = '$user_id'";
        $result = $conn->query($sql);
        $cart = [];
        while($row = $result->fetch_assoc()) { $cart[] = $row; }
        echo json_encode($cart);
        break;

    case 'removeFromCart':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data && isset($data['id'])) {
            $id = $conn->real_escape_string($data['id']);
            $sql = "DELETE FROM cart WHERE id = $id";
            if ($conn->query($sql) === TRUE) {
                echo json_encode(["status" => "success"]);
            }
        }
        break;

    case 'enroll':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data && isset($data['user_id']) && isset($data['course_id'])) {
            $user_id = $conn->real_escape_string($data['user_id']);
            $course_id = $conn->real_escape_string($data['course_id']);
            $payment_status = $conn->real_escape_string($data['payment_status'] ?? 'paid');
            $transaction_id = $conn->real_escape_string($data['transaction_id'] ?? '');
            $amount = $conn->real_escape_string($data['amount'] ?? 0);
            $payment_method = $conn->real_escape_string($data['payment_method'] ?? 'manual');
            
            $sql = "INSERT IGNORE INTO enrollments (user_id, course_id, payment_status, transaction_id, amount, payment_method) 
                    VALUES ('$user_id', '$course_id', '$payment_status', '$transaction_id', '$amount', '$payment_method')";
            if ($conn->query($sql) === TRUE) {
                // Remove from cart if exists
                $conn->query("DELETE FROM cart WHERE user_id = '$user_id' AND course_id = '$course_id'");
                echo json_encode(["status" => "success"]);
            } else {
                echo json_encode(["status" => "error", "message" => $conn->error]);
            }
        }
        break;

    case 'getEnrollments':
        $user_id = $conn->real_escape_string($_GET['user_id']);
        $sql = "SELECT e.*, crs.title, crs.image_url, crs.instructor FROM enrollments e JOIN courses crs ON e.course_id = crs.id WHERE e.user_id = '$user_id'";
        $result = $conn->query($sql);
        $enrollments = [];
        while($row = $result->fetch_assoc()) { $enrollments[] = $row; }
        echo json_encode($enrollments);
        break;

    case 'getAllEnrollments':
        $sql = "SELECT e.*, crs.title as course_title, crs.image_url as course_image, u.name as user_name, u.email as user_email 
                FROM enrollments e 
                JOIN courses crs ON e.course_id = crs.id 
                JOIN users u ON e.user_id = u.id 
                ORDER BY e.id DESC";
        $result = $conn->query($sql);
        $enrollments = [];
        if ($result && $result->num_rows > 0) {
            while($row = $result->fetch_assoc()) { 
                $enrollments[] = [
                    "id" => $row['id'],
                    "user_id" => $row['user_id'],
                    "course_id" => $row['course_id'],
                    "payment_status" => $row['payment_status'],
                    "transaction_id" => $row['transaction_id'],
                    "amount" => (float)$row['amount'],
                    "payment_method" => $row['payment_method'],
                    "enrolled_at" => $row['enrolled_at'],
                    "course_title" => $row['course_title'],
                    "user_name" => $row['user_name'],
                    "user_email" => $row['user_email']
                ];
            }
        }
        echo json_encode($enrollments);
        break;

    case 'updateEnrollmentStatus':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data && isset($data['id']) && isset($data['status'])) {
            $id = $conn->real_escape_string($data['id']);
            $status = $conn->real_escape_string($data['status']);
            $sql = "UPDATE enrollments SET payment_status = '$status' WHERE id = $id";
            if($conn->query($sql) === TRUE) echo json_encode(["status" => "success"]);
            else echo json_encode(["status" => "error", "message" => $conn->error]);
        }
        break;

    case 'getAdminStats':
        $stats = [
            "totalUsers" => 0,
            "totalCourses" => 0,
            "totalEnrollments" => 0,
            "totalRevenue" => 0,
            "pendingCourses" => 0
        ];
        
        $res = $conn->query("SELECT COUNT(*) as count FROM users");
        if($row = $res->fetch_assoc()) $stats["totalUsers"] = (int)$row["count"];
        
        $res = $conn->query("SELECT COUNT(*) as count FROM courses");
        if($row = $res->fetch_assoc()) $stats["totalCourses"] = (int)$row["count"];
        
        $res = $conn->query("SELECT COUNT(*) as count FROM courses WHERE is_approved = 'pending'");
        if($row = $res->fetch_assoc()) $stats["pendingCourses"] = (int)$row["count"];
        
        $res = $conn->query("SELECT COUNT(*) as count, SUM(amount) as revenue FROM enrollments WHERE payment_status = 'paid'");
        if($row = $res->fetch_assoc()) {
            $stats["totalEnrollments"] = (int)$row["count"];
            $stats["totalRevenue"] = (float)($row["revenue"] ?? 0);
        }
        
        echo json_encode($stats);
        break;

    case 'addQuiz':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data) {
            $course_id = $conn->real_escape_string($data['course_id']);
            $title = $conn->real_escape_string($data['title']);
            $questions = $conn->real_escape_string(json_encode($data['questions']));
            $section_id = isset($data['section_id']) ? "'" . $conn->real_escape_string($data['section_id']) . "'" : "NULL";
            $sql = "INSERT INTO quizzes (course_id, section_id, title, questions) VALUES ('$course_id', $section_id, '$title', '$questions')";
            if($conn->query($sql) === TRUE) echo json_encode(["status" => "success"]);
            else echo json_encode(["status" => "error", "message" => $conn->error]);
        }
        break;

    case 'getQuizzes':
        $course_id = $conn->real_escape_string($_GET['course_id']);
        $sql = "SELECT * FROM quizzes WHERE course_id = '$course_id'";
        $result = $conn->query($sql);
        $quizzes = [];
        while($row = $result->fetch_assoc()) {
            $row['questions'] = json_decode($row['questions']);
            $quizzes[] = $row;
        }
        echo json_encode($quizzes);
        break;

    case 'addAssignment':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data) {
            $course_id = $conn->real_escape_string($data['course_id']);
            $title = $conn->real_escape_string($data['title']);
            $description = $conn->real_escape_string($data['description']);
            $deadline = $conn->real_escape_string($data['deadline']);
            $section_id = isset($data['section_id']) ? "'" . $conn->real_escape_string($data['section_id']) . "'" : "NULL";
            $sql = "INSERT INTO assignments (course_id, section_id, title, description, deadline) VALUES ('$course_id', $section_id, '$title', '$description', '$deadline')";
            if($conn->query($sql) === TRUE) echo json_encode(["status" => "success"]);
            else echo json_encode(["status" => "error", "message" => $conn->error]);
        }
        break;

    case 'getAssignments':
        $course_id = $conn->real_escape_string($_GET['course_id']);
        $sql = "SELECT * FROM assignments WHERE course_id = '$course_id'";
        $result = $conn->query($sql);
        $assignments = [];
        while($row = $result->fetch_assoc()) { $assignments[] = $row; }
        echo json_encode($assignments);
        break;

    case 'signup':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data && isset($data['email']) && isset($data['password'])) {
            $name = $conn->real_escape_string($data['name']);
            $email = $conn->real_escape_string($data['email']);
            $password = password_hash($data['password'], PASSWORD_DEFAULT);
            $role = isset($data['role']) ? $conn->real_escape_string($data['role']) : 'student';

            // Check if email exists
            $check_sql = "SELECT id FROM users WHERE email = '$email'";
            if ($conn->query($check_sql)->num_rows > 0) {
                echo json_encode(["status" => "error", "message" => "Email already exists"]);
            } else {
                $sql = "INSERT INTO users (name, email, password, role) VALUES ('$name', '$email', '$password', '$role')";
                if ($conn->query($sql) === TRUE) {
                    $userId = $conn->insert_id;
                    echo json_encode([
                        "status" => "success", 
                        "user" => [
                            "id" => $userId,
                            "name" => $name,
                            "email" => $email,
                            "role" => $role
                        ]
                    ]);
                } else {
                    echo json_encode(["status" => "error", "message" => $conn->error]);
                }
            }
        } else {
            echo json_encode(["status" => "error", "message" => "Invalid data"]);
        }
        break;

    case 'login':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data && isset($data['email']) && isset($data['password'])) {
            $email = $conn->real_escape_string($data['email']);
            $password = $data['password'];

            $sql = "SELECT id, name, email, password, role FROM users WHERE email = '$email'";
            $result = $conn->query($sql);
            
            if ($result->num_rows > 0) {
                $user = $result->fetch_assoc();
                if (password_verify($password, $user['password'])) {
                    unset($user['password']); // don't send password hash to client
                    echo json_encode(["status" => "success", "user" => $user]);
                } else {
                    echo json_encode(["status" => "error", "message" => "Incorrect password"]);
                }
            } else {
                echo json_encode(["status" => "error", "message" => "User not found"]);
            }
        } else {
            echo json_encode(["status" => "error", "message" => "Invalid data"]);
        }
        break;

    case 'getReviews':
        $course_id = $conn->real_escape_string($_GET['course_id']);
        $sql = "SELECT id, user_id, user_name, rating, comment, created_at 
                FROM course_reviews 
                WHERE course_id = '$course_id' 
                ORDER BY created_at DESC";
        $result = $conn->query($sql);
        $reviews = [];
        if ($result && $result->num_rows > 0) {
            while($row = $result->fetch_assoc()) {
                $row['rating'] = (int)$row['rating'];
                $reviews[] = $row;
            }
        }
        echo json_encode($reviews);
        break;

    case 'addReview':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data && isset($data['course_id']) && isset($data['user_id']) && isset($data['comment'])) {
            $course_id = $conn->real_escape_string($data['course_id']);
            $user_id   = $conn->real_escape_string($data['user_id']);
            $user_name = $conn->real_escape_string($data['user_name'] ?? 'Anonymous');
            $rating    = (int)($data['rating'] ?? 5);
            if ($rating < 1) $rating = 1;
            if ($rating > 5) $rating = 5;
            $comment   = $conn->real_escape_string($data['comment']);

            // Upsert: one review per user per course
            $sql = "INSERT INTO course_reviews (course_id, user_id, user_name, rating, comment)
                    VALUES ('$course_id', '$user_id', '$user_name', '$rating', '$comment')
                    ON DUPLICATE KEY UPDATE rating='$rating', comment='$comment', created_at=NOW()";

            if ($conn->query($sql) === TRUE) {
                // Update avg rating on courses table
                $conn->query("UPDATE courses SET 
                    rating = (SELECT AVG(rating) FROM course_reviews WHERE course_id = '$course_id'),
                    reviews = (SELECT COUNT(*) FROM course_reviews WHERE course_id = '$course_id')
                    WHERE id = '$course_id'");
                echo json_encode(["status" => "success", "id" => $conn->insert_id]);
            } else {
                echo json_encode(["status" => "error", "message" => $conn->error]);
            }
        } else {
            echo json_encode(["status" => "error", "message" => "Missing required fields"]);
        }
        break;

    case 'deleteReview':
        $data = json_decode(file_get_contents("php://input"), true);
        if($data && isset($data['id']) && isset($data['user_id'])) {
            $id      = $conn->real_escape_string($data['id']);
            $user_id = $conn->real_escape_string($data['user_id']);
            // Only delete own review (or admin passes user_id = 0)
            $where = $data['user_id'] == 0 ? "id = $id" : "id = $id AND user_id = '$user_id'";
            $sql = "DELETE FROM course_reviews WHERE $where";
            if ($conn->query($sql) === TRUE && $conn->affected_rows > 0) {
                echo json_encode(["status" => "success"]);
            } else {
                echo json_encode(["status" => "error", "message" => "Not found or not authorized"]);
            }
        }
        break;

    default:
        echo json_encode(["error" => "Invalid action"]);
        break;
}

$conn->close();
?>
