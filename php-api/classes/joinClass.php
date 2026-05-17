<?php

header("Content-Type: application/json");

include("../config/db.php");

$data = json_decode(file_get_contents("php://input"));

$classCode = $data->classCode;
$studentId = $data->studentId;

$check = $conn->prepare(
    "SELECT * FROM Classes WHERE classCode=?"
);

$check->bind_param("s", $classCode);

$check->execute();

$result = $check->get_result();

if ($result->num_rows === 0) {

    echo json_encode([
        "msg" => "Invalid class code"
    ]);

    exit();
}

$class = $result->fetch_assoc();

$classId = $class["id"];

$existing = $conn->prepare(
    "SELECT * FROM ClassStudents
     WHERE classId=? AND studentId=?"
);

$existing->bind_param(
    "is",
    $classId,
    $studentId
);

$existing->execute();

$existingResult = $existing->get_result();

if ($existingResult->num_rows > 0) {

    echo json_encode([
        "msg" => "Already joined"
    ]);

    exit();
}

$insert = $conn->prepare(
    "INSERT INTO ClassStudents
    (classId, studentId)
    VALUES (?, ?)"
);

$insert->bind_param(
    "is",
    $classId,
    $studentId
);

if ($insert->execute()) {

    echo json_encode([
        "msg" => "Joined successfully"
    ]);

} else {

    echo json_encode([
        "msg" => "Join failed"
    ]);
}

?>