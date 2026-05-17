<?php

header("Content-Type: application/json");

include("../config/db.php");

$data = json_decode(file_get_contents("php://input"));

$subjectName = $data->subjectName;
$section = $data->section;
$courseCode = $data->courseCode;
$teacherId = $data->teacherId;

$classCode = strtoupper(substr(md5(time()), 0, 6));

$sql = "INSERT INTO Classes
(subjectName, section, courseCode, classCode, teacherId)
VALUES (?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
    "sssss",
    $subjectName,
    $section,
    $courseCode,
    $classCode,
    $teacherId
);

if ($stmt->execute()) {

    echo json_encode([
        "message" => "Class created successfully",
        "classCode" => $classCode
    ]);

} else {

    echo json_encode([
        "error" => "Failed to create class"
    ]);
}

?>