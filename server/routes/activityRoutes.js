const router = require("express").Router();
const {
    createActivity,
    getPendingActivities
} = require("../controllers/activityController");

router.get("/:userId", getPendingActivities);

router.post("/create", createActivity);

module.exports = router;