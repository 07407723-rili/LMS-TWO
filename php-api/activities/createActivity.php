<?php

header("Content-Type: application/json");

include("../config/db.php");

$data = json_decode(file_get_contents("php://input"));

$title = $data->title;
$description = $data->description;
$dueDate = $data->dueDate;
$classId = $data->classId;
$createdBy = $data->userId;

$sql = "INSERT INTO Activities
(title, description, dueDate, classId, createdBy)
VALUES (?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
    "sssii",
    $title,
    $description,
    $dueDate,
    $classId,
    $createdBy
);

if ($stmt->execute()) {

    echo json_encode([
        "message" => "Activity created"
    ]);

} else {

    echo json_encode([
        "error" => "Failed to create activity"
    ]);
}

?>