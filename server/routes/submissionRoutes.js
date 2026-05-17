const router = require("express").Router();
const {
    submitWork,
    getSubmissions,
    gradeSubmission
} = require("../controllers/submissionController");

router.post("/submit", submitWork);
router.get("/:classworkId", getSubmissions);
router.put("/grade/:id", gradeSubmission);

module.exports = router;