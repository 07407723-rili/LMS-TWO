const express = require("express");
const router = express.Router();
const classController = require("../controllers/classController");

router.post("/create", classController.createClass);
router.post("/join", classController.joinClass);
router.get("/", classController.getClasses);
router.get("/people/:classId", classController.getClassPeople);

module.exports = router;