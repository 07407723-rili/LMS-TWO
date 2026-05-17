const API_URL = "http://127.0.0.1:5000/api";
const PHP_API = "http://localhost/LMStwo/php-api";

/* ================= SAFE FETCH WRAPPER ================= */
async function request(url, options = {}) {
    try {
        const res = await fetch(url, {
            headers: {
                "Content-Type": "application/json",
                ...(options.headers || {})
            },
            ...options
        });

        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
            throw new Error(data.msg || data.error || "Request failed");
        }

        return data;

    } catch (err) {
        console.log("API error:", err.message);
        throw err;
    }
}

/* ================= AUTH (NODE) ================= */
function register(data) {
    return request(`${API_URL}/auth/register`, {
        method: "POST",
        body: JSON.stringify(data)
    });
}

function login(data) {
    return request(`${API_URL}/auth/login`, {
        method: "POST",
        body: JSON.stringify(data)
    });
}

/* ================= CLASSES ================= */

function getClasses(userId) {
    return request(`${API_URL}/classes?userId=${userId}`);
}

function createClass(data) {
    return request(`${API_URL}/classes/create`, {
        method: "POST",
        body: JSON.stringify(data)
    });
}

function joinClass(data) {
    return request(`${API_URL}/classes/join`, {
        method: "POST",
        body: JSON.stringify(data)
    });
}

/* ================= ACTIVITIES  ================= */
function getActivities(userId) {
    return request(`${PHP_API}/activities/getActivities.php?userId=${userId}`);
}

function createActivity(data) {
    return request(`${PHP_API}/activities/createActivity.php`, {
        method: "POST",
        body: JSON.stringify(data)
    });
}

/* ================= SUBMISSIONS (NODE) ================= */
function getSubmissions(classworkId) {
    return request(`${API_URL}/submissions/${classworkId}`);
}

function submitWork(data) {
    return request(`${API_URL}/submissions/submit`, {
        method: "POST",
        body: JSON.stringify(data)
    });
}

function gradeSubmission(id, data) {
    return request(`${API_URL}/submissions/grade/${id}`, {
        method: "PUT",
        body: JSON.stringify(data)
    });
}

/* ================= ANNOUNCEMENTS (OPTIONAL NODE) ================= */
function getAnnouncements(classId) {
    return request(`${API_URL}/announcements/${classId}`);
}

function createAnnouncement(data) {
    return request(`${API_URL}/announcements/create`, {
        method: "POST",
        body: JSON.stringify(data)
    });
}