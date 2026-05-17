/**
 * Handles LMS class management features such as:
 * - creating classes
 * - joining classes
 * - retrieving class lists
 * - retrieving class participants
 *
 * This controller connects the frontend dashboard
 * with the MySQL database models.
 *
 * @author Jaidan Gabriel O.Rili
 * @since 2026-04-13
 */

const Class = require("../sqlModels/Class");
const ClassStudent = require("../sqlModels/ClassStudent");

/**
 * Generates a unique 6-character class code.
 *
 * The generated code is used by students
 * to join a class.
 *
 * @returns {string} Generated class code
 */
/* ================= CLASS CODE GENERATOR ================= */
function generateClassCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";

    for (let i = 0; i < 6; i++) {
        code += chars[Math.floor(Math.random() * chars.length)];
    }

    return code;
}

/**
 * Creates a new class for faculty users.
 *
 * Validates required fields and automatically
 * generates a unique class code.
 *
 * @param {Object} req Express request object
 * @param {Object} req.body Request body data
 * @param {string} req.body.subjectName Subject name
 * @param {string} req.body.section Section name
 * @param {string} req.body.teacherId Faculty user ID
 *
 * @param {Object} res Express response object
 *
 * @returns {Promise<void>}
 */

/* ================= CREATE CLASS ================= */
exports.createClass = async (req, res) => {
    try {
        const { subjectName, section, teacherId } = req.body;

        console.log("CREATE CLASS BODY:", req.body);

        if (!subjectName || !section || !teacherId) {
            return res.status(400).json({
                error: "Missing required fields"
            });
        }

        /* ================= UNIQUE CLASS CODE ================= */
        let classCode;
        let exists = true;

        while (exists) {
            classCode = generateClassCode();

            const found = await Class.findOne({
                where: { classCode }
            });

            exists = !!found;
        }

        const newClass = await Class.create({
            subjectName,
            section,
            teacherId,
            classCode
        });

        return res.json({
            msg: "Class created successfully",
            class: newClass
        });

    } catch (err) {
        console.log("🔥 CREATE CLASS ERROR:", err);
        return res.status(500).json({
            error: err.message
        });
    }
};

        /* ================= ENSURE UNIQUE CLASS CODE ================= */
      exports.createClass = async (req, res) => {
    try {
        const { subjectName, section, teacherId } = req.body;

        if (!subjectName || !section || !teacherId) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        let classCode;
        let exists = true;

        while (exists) {
            classCode = generateClassCode();

            const found = await Class.findOne({
                where: { classCode }
            });

            exists = !!found;
        }

        const newClass = await Class.create({
            subjectName,
            section,
            teacherId,
            classCode
        });

        return res.json({
            msg: "Class created successfully",
            class: newClass
        });

    } catch (err) {
        console.log("CREATE CLASS ERROR:", err);
        return res.status(500).json({
            error: err.message
        });
    }
};

/**
 * Allows a student to join a class
 * using a generated class code.
 *
 * Prevents duplicate enrollments.
 *
 * @param {Object} req Express request object
 * @param {Object} res Express response object
 *
 * @returns {Promise<void>}
 */

/* ================= JOIN CLASS ================= */
exports.joinClass = async (req, res) => {
    try {
        const { classCode, studentId } = req.body;

        if (!classCode || !studentId) {
            return res.status(400).json({
                error: "Missing fields"
            });
        }

        const foundClass = await Class.findOne({
            where: { classCode }
        });

        if (!foundClass) {
            return res.status(404).json({
                msg: "Invalid class code"
            });
        }

        const existing = await ClassStudent.findOne({
            where: {
                classId: foundClass.id,
                studentId
            }
        });

        if (existing) {
            return res.json({
                msg: "Already joined this class"
            });
        }

        await ClassStudent.create({
            classId: foundClass.id,
            studentId
        });

        res.json({
            msg: "Joined class successfully"
        });

    } catch (err) {
        console.log("Join class error:", err);
        res.status(500).json({ error: "Failed to join class" });
    }
};

/**
 * Retrieves all classes associated
 * with a user.
 *
 * Includes:
 * - faculty-owned classes
 * - student-enrolled classes
 *
 * @param {Object} req Express request object
 * @param {Object} res Express response object
 *
 * @returns {Promise<void>}
 */

/* ================= GET CLASSES ================= */
exports.getClasses = async (req, res) => {
    try {

        const userId = req.query.userId;

        if (!userId) {
            return res.json([]);
        }

        const teacherClasses = await Class.findAll({
            where: { teacherId: userId }
        });

        const joined = await ClassStudent.findAll({
            where: { studentId: userId }
        });

        const joinedIds = joined.map(j => j.classId);

        let studentClasses = [];

        if (joinedIds.length > 0) {
            studentClasses = await Class.findAll({
                where: { id: joinedIds }
            });
        }

        const unique = [];
        const seen = new Set();

        for (let c of all) {
            if (!seen.has(c.id)) {
                seen.add(c.id);
                unique.push(c);
            }
        }

        return res.json(unique);

    } catch (err) {
        console.log("Get classes error:", err);
        return res.status(500).json({ error: err.message });
    }
};

/**
 * Retrieves class participants including:
 * - teacher
 * - enrolled students
 *
 * @param {Object} req Express request object
 * @param {Object} res Express response object
 *
 * @returns {Promise<void>}
 */

/* ================= CLASS PEOPLE ================= */
exports.getClassPeople = async (req, res) => {
    try {

        const { classId } = req.params;

        if (!classId) {
            return res.status(400).json({
                error: "Missing classId"
            });
        }

        const classData = await Class.findByPk(classId);

        if (!classData) {
            return res.status(404).json({
                error: "Class not found"
            });
        }

        const students = await ClassStudent.findAll({
            where: { classId }
        });

        res.json({
            teacherId: classData.teacherId,
            students: students.map(s => ({
                studentId: s.studentId
            }))
        });

    } catch (err) {
        console.log("People error:", err);
        res.status(500).json({ error: "Failed to load people" });
    }
};