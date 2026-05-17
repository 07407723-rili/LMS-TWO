/* ================= AUTH ================= */
const user = JSON.parse(localStorage.getItem("user"));
const token = localStorage.getItem("token");

if (!token || !user) {
    window.location.href = "login.html";
}

const userId = user?._id || user?.id;
const role = user?.role || "student";

let currentClassId = null;

/* ================= TOAST ================= */
function showToast(message, type = "success", duration = 5000) {

    const container = document.getElementById("toastContainer");

    if (!container) return;

    const oldToast = document.querySelector(".toast");

    if (oldToast) {
        oldToast.remove();
    }

    const toast = document.createElement("div");

    toast.className = `toast ${type}`;

    toast.innerHTML = `
        <div class="toast-message">
            ${message}
        </div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("show");
    }, 10);

    // auto remove
    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {
            toast.remove();
        }, 300);

    }, duration);
}

/* ================= INIT ================= */
function init() {
    setupDashboard();
    loadClasses();
    loadDashboardStats();

    if (role === "student") {
        loadPendingActivities();
    }
}

/* ================= ROLE UI ================= */
function setupDashboard() {
    document.getElementById("facultyPanel")?.style.setProperty(
        "display",
        role === "faculty" ? "block" : "none"
    );

    document.getElementById("studentPanel")?.style.setProperty(
        "display",
        role === "student" ? "block" : "none"
    );

    const roleText = document.getElementById("roleText");
    if (roleText) roleText.innerText = role.toUpperCase();

    const roleBadge = document.getElementById("roleBadge");
    if (roleBadge) roleBadge.innerText = role.toUpperCase();
}

/* ================= API WRAPPERS ================= */
async function api(url, options) {
  try {
    const response = await fetch(url, options);
    const data = await response.json();
    return data; // ✅ no undefined variable
  } catch (err) {
    console.error("Server error response:", err);
    throw err;
  }
}

/* ================= LOAD CLASSES ================= */
async function loadClasses() {
    try {
        const classes = await api(`http://127.0.0.1:5000/api/classes?userId=${userId}`);

        const container = document.getElementById("classList");
        if (!container) return;

        container.innerHTML = "";

        if (!Array.isArray(classes) || classes.length === 0) {
            container.innerHTML = "<p>No classes found.</p>";
            return;
        }

        classes.forEach(c => {
            const id = c.id || c._id;

            container.innerHTML += `
                <div class="card class-card" onclick="selectClass('${id}', event)">
                    <h3>${c.subjectName}</h3>
                    <p>${c.section || ""}</p>
                    <p><b>${c.classCode}</b></p>
                </div>
            `;
        });

        document.getElementById("totalClasses").innerText = classes.length;

    } catch (err) {
        console.log(err);
        showToast(err.message, "error");
    }
}

/* ================= SELECT CLASS ================= */
function selectClass(id, event) {
    currentClassId = id;

    document.querySelectorAll(".class-card")
        .forEach(c => c.classList.remove("active-class"));

    event.currentTarget.classList.add("active-class");

    loadPendingActivities();
    loadPeople(id);

    if (role === "faculty") {
        loadSubmissions(id);
    }
}

/* ================= CREATE CLASS ================= */
async function createClass() {

    try {

        const subject = document.getElementById("subject").value;
        const section = document.getElementById("section").value;

        if (!subject || !section) {
            return showToast("Fill all fields", "error");
        }

        const res = await api("http://localhost:5000/api/classes/create", {
            method: "POST",

            body: JSON.stringify({
                subjectName: subject,
                section,
                teacherId: userId
            })
        });

        showToast(
            `Class created! Code: ${res.class.classCode}`,
            "success",
            10000
        );

        closeModal("createClassModal");

        await loadClasses();
        await loadDashboardStats();

        document.getElementById("subject").value = "";
        document.getElementById("section").value = "";

    } catch (err) {

        console.log(err);

        showToast(
            err.message || "Failed to create class",
            "error"
        );
    }
}

//* ================= JOIN CLASS ================= */
async function joinClass() {
    try {
        const joinCode = document.getElementById("joinCode").value.trim();

        if (!joinCode) {
            return showToast("Enter class code", "error");
        }

        // ✅ Get current user from localStorage
        const currentUser = JSON.parse(localStorage.getItem("user"));
        const userId = currentUser?.id || currentUser?.email; 
        // adjust depending on what your backend expects

        const res = await api("http://localhost:5000/api/classes/join", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                classCode: joinCode,
                studentId: userId
            })
        });

        closeModal("joinClassModal");
        document.getElementById("joinCode").value = "";

        await loadClasses();
        await loadDashboardStats();

        showToast(res?.msg || "Joined class!", "success");

    } catch (err) {
        console.log(err);
        showToast(err.message || "Join failed", "error");
    }
}

/* ================= MODALS ================= */
function openModal(id) {
    document.getElementById(id)?.classList.remove("hidden");
}

function closeModal(id) {
    document.getElementById(id)?.classList.add("hidden");
}

/* ================= ACTIVITIES ================= */
async function loadPendingActivities() {
    try {
        const activities = await api(`http://localhost:5000/api/activities/${userId}`);

        const container = document.getElementById("activityList");
        if (!container) return;

        container.innerHTML = "";

        const filtered = activities.filter(a =>
            !currentClassId || String(a.classId) === String(currentClassId)
        );

        if (!filtered.length) {
            container.innerHTML = "<p>No activities</p>";
            return;
        }

        filtered.forEach(a => {
            const id = a.id || a._id;

            container.innerHTML += `
                <div class="card">
                    <h3>${a.title}</h3>
                    <p>${a.description}</p>

                    <button onclick="submitHandler('${id}')">
                        Submit
                    </button>
                </div>
            `;
        });

    } catch (err) {
        showToast(err.message, "error");
    }
}

/* ================= SUBMIT ================= */
async function submitHandler(classworkId) {
    try {
        const content = prompt("Answer:");
        if (!content) return;

        await api("http://localhost:5000/api/submissions/submit", {
            method: "POST",
            body: JSON.stringify({
                classworkId,
                studentId: userId,
                content
            })
        });

        showToast("Submitted!");
        loadPendingActivities();

    } catch (err) {
        showToast(err.message, "error");
    }
}

/* ================= PEOPLE ================= */
async function loadPeople(classId) {
    try {
        const data = await api(`http://localhost:5000/api/classes/people/${classId}`);

        document.getElementById("peopleContent").innerHTML = `
            <div class="card">
                <h3>Teacher</h3>
                <p>${data.teacherId}</p>
            </div>
        `;
    } catch (err) {
        console.log(err);
    }
}

/* ================= STATS ================= */
async function loadDashboardStats() {
    try {
        const classes = await api(`http://localhost:5000/api/classes?userId=${userId}`);
        const activities = await api(`http://localhost:5000/api/activities/${userId}`);

        document.getElementById("totalClasses").innerText =
        Array.isArray(classes) ? classes.length : 0;
        document.getElementById("pendingCount").innerText = activities.length;

    } catch (err) {
        console.log(err);
    }
}

/* ================= LOGOUT ================= */
function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}

/* ================= START ================= */
init();