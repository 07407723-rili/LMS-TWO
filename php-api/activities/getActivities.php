<?php

header("Content-Type: application/json");

include("../config/db.php");

$userId = $_GET["userId"];

$activities = [];

/* GET STUDENT CLASSES */

$classQuery = $conn->prepare(
    "SELECT classId
     FROM ClassStudents
     WHERE studentId=?"
);

$classQuery->bind_param("s", $userId);

$classQuery->execute();

$classResult = $classQuery->get_result();

$classIds = [];

while ($row = $classResult->fetch_assoc()) {
    $classIds[] = $row["classId"];
}

/* ALSO INCLUDE TEACHER CLASSES */

$teacherQuery = $conn->prepare(
    "SELECT id
     FROM Classes
     WHERE teacherId=?"
);

$teacherQuery->bind_param("s", $userId);

$teacherQuery->execute();

$teacherResult = $teacherQuery->get_result();

while ($row = $teacherResult->fetch_assoc()) {
    $classIds[] = $row["id"];
}

$classIds = array_unique($classIds);

if (count($classIds) === 0) {

    echo json_encode([]);

    exit();
}

/* BUILD QUERY */

$placeholders = implode(
    ",",
    array_fill(0, count($classIds), "?")
);

$types = str_repeat("i", count($classIds));

$sql = "
    SELECT *
    FROM Activities
    WHERE classId IN ($placeholders)
    ORDER BY dueDate ASC
";

$stmt = $conn->prepare($sql);

$stmt->bind_param($types, ...$classIds);

$stmt->execute();

$result = $stmt->get_result();

while ($row = $result->fetch_assoc()) {
    $activities[] = $row;
}

echo json_encode($activities);

?>