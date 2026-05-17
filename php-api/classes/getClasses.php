<?php

header("Content-Type: application/json");

include("../config/db.php");

$userId = $_GET["userId"];

$classes = [];

/* TEACHER CLASSES */

$teacherQuery = $conn->prepare(
    "SELECT * FROM Classes WHERE teacherId=?"
);

$teacherQuery->bind_param("s", $userId);

$teacherQuery->execute();

$teacherResult = $teacherQuery->get_result();

while ($row = $teacherResult->fetch_assoc()) {
    $classes[] = $row;
}

/* STUDENT CLASSES */

$studentQuery = $conn->prepare(
    "SELECT c.*
     FROM Classes c
     JOIN ClassStudents cs
     ON c.id = cs.classId
     WHERE cs.studentId=?"
);

$studentQuery->bind_param("s", $userId);

$studentQuery->execute();

$studentResult = $studentQuery->get_result();

while ($row = $studentResult->fetch_assoc()) {
    $classes[] = $row;
}

echo json_encode($classes);

?>