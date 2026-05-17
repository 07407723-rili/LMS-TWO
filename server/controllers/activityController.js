/**
 * Handles LMS activity/classwork management including:
 * - creating activities
 * - retrieving activities
 * - managing student submissions (if included)
 *
 * This controller connects teachers and students
 * through assigned classwork tasks.
 *
 * @author Jaidan Gabriel O. Rili
 * @since 2026-05-2
 */
const Activity = require("../sqlModels/Activity");
const ClassStudent = require("../sqlModels/ClassStudent");

/**
 * Creates a new class activity or assignment.
 *
 * Teachers use this to assign tasks to a class.
 *
 * @param {Object} req Express request object
 * @param {Object} req.body Activity data
 * @param {string} req.body.title Activity title
 * @param {string} req.body.description Activity description
 * @param {string} req.body.classId Target class ID
 * @param {string} req.body.userId Teacher ID
 *
 * @param {Object} res Express response object
 *
 * @returns {Promise<void>}
 */

/* ================= CREATE ACTIVITY ================= */
exports.createActivity = async (req, res) => {

    try {

        const {
            title,
            description,
            dueDate,
            classId,
            userId
        } = req.body;

        const activity = await Activity.create({
            title,
            description,
            dueDate,
            classId,
            createdBy: userId
        });

        res.json(activity);

    } catch (err) {

        console.log("create activity error:", err);

        res.status(500).json({
            error: "Failed to create activity"
        });
    }
};

/**
 * Retrieves activities for a specific user or class.
 *
 * Used to display pending and assigned tasks
 * on the student dashboard.
 *
 * @param {Object} req Express request object
 * @param {Object} res Express response object
 *
 * @returns {Promise<void>}
 */

/* ================= GET ACTIVITIES ================= */
exports.getPendingActivities = async (req, res) => {

    try {

        const { userId } = req.params;

        // enrolled classes
        const joined = await ClassStudent.findAll({
            where: {
                studentId: userId
            }
        });

        const classIds =
            joined.map(j => j.classId);

        const activities = await Activity.findAll({
            where: {
                classId: classIds
            },
            order: [["dueDate", "ASC"]]
        });

        res.json(activities);

    } catch (err) {

        console.log("get activities error:", err);

        res.status(500).json({
            error: "Failed to fetch activities"
        });
    }
};