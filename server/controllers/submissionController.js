/**
 * Handles student submissions and grading features including:
 * - submitting classwork answers
 * - retrieving submissions
 * - grading student work
 *
 * This controller connects student activity submissions
 * with teacher evaluation and grading.
 *
 * @author Jaidan Gabriel O. Rili
 * @since 2026-05-5
 */

const Submission = require("../models/Submission");

/**
 * Submits a student's answer for a class activity.
 *
 * Each submission is linked to a classwork and student ID.
 *
 * @param {Object} req Express request object
 * @param {Object} req.body Submission data
 * @param {string} req.body.classworkId Activity ID
 * @param {string} req.body.studentId Student ID
 * @param {string} req.body.content Student answer/content
 *
 * @param {Object} res Express response object
 *
 * @returns {Promise<void>}
 */

// submit
exports.submitWork = async (req, res) => {
    try {
        const { classworkId, studentId, content } = req.body;

        const submission = await Submission.create({
            classworkId,
            studentId,
            content,
            status: "submitted"
        });

        res.json(submission);

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Submit failed" });
    }
};

/**
 * Retrieves all submissions for a specific classwork.
 *
 * Used by teachers to review student answers.
 *
 * @param {Object} req Express request object
 * @param {Object} res Express response object
 *
 * @returns {Promise<void>}
 */

// get submissions
exports.getSubmissions = async (req, res) => {
    try {
        const { classworkId } = req.params;

        const submissions = await Submission.findAll({
            where: { classworkId }
        });

        res.json(submissions);

    } catch (err) {
        res.status(500).json({ error: "Fetch failed" });
    }
};

/**
 * Grades a student submission.
 *
 * Updates score/feedback for a submitted answer.
 *
 * @param {Object} req Express request object
 * @param {Object} req.params.id Submission ID
 * @param {Object} req.body Grade data
 * @param {number} req.body.score Score given
 * @param {string} req.body.feedback Teacher feedback
 *
 * @param {Object} res Express response object
 *
 * @returns {Promise<void>}
 */

// grade
exports.gradeSubmission = async (req, res) => {
    try {
        const { id } = req.params;
        const { grade, feedback } = req.body;

        const submission = await Submission.findByPk(id);

        if (!submission) {
            return res.status(404).json({ error: "Not found" });
        }

        submission.grade = grade;
        submission.feedback = feedback;

        await submission.save();

        res.json(submission);

    } catch (err) {
        res.status(500).json({ error: "Grade failed" });
    }
};