const $ = (id) => document.getElementById(id);

// Default tasks (owner = student email)
const defaultTasks = [
  { id: 1, owner: "student@institute.edu", title: "Submit DBMS assignment",    description: "Write SQL queries for the library schema.", due: "2026-12-03", status: "In Progress" },
  { id: 2, owner: "student@institute.edu", title: "Prepare mini project demo", description: "Record a short demo of the quiz app.",      due: "2026-12-08", status: "Pending" },
  { id: 3, owner: "student@institute.edu", title: "Java lab record",           description: "Complete experiments 7 to 10.",             due: "2026-11-25", status: "Completed" },
  { id: 4, owner: "student@institute.edu", title: "Read REST API notes",       description: "Finish the HTTP methods chapter.",          due: "2026-12-12", status: "Pending" }
];

// Load tasks (saved in localStorage so changes stay after page change)
let tasks = JSON.parse(localStorage.getItem("tasks")) || defaultTasks;

const statusClass = {
  "Pending": "pending",
  "In Progress": "progress",
  "Completed": "completed"
};

// Who is logged in?
const user = JSON.parse(sessionStorage.getItem("user"));
const pageRole = document.body.dataset.role;

// Not logged in, or wrong page for this role -> back to login
if (!user || user.role !== pageRole) {
  window.location.href = "index.html";
} else {
  $("who").textContent = user.name + " (" + user.role + ")";
  render();
}

// Logout
$("logoutBtn").addEventListener("click", function () {
  sessionStorage.removeItem("user");
  window.location.href = "index.html";
});

// Student sees own tasks, Mentor sees all
function visibleTasks() {
  if (user.role === "Mentor") return tasks;
  return tasks.filter(t => t.owner === user.email);
}

function render() {
  const list = visibleTasks();

  // Counters
  $("cTotal").textContent = list.length;
  $("cDone").textContent  = list.filter(t => t.status === "Completed").length;
  $("cPend").textContent  = list.filter(t => t.status === "Pending").length;

  // Cards
  $("taskGrid").innerHTML = list.map(t => `
    <div class="card ${statusClass[t.status]}">
      <span class="badge">${t.status}</span>
      <h3>${t.title}</h3>
      <p>${t.description}</p>
      <small>Due: ${t.due}</small>
      <select onchange="changeStatus(${t.id}, this.value)">
        <option ${t.status === "Pending" ? "selected" : ""}>Pending</option>
        <option ${t.status === "In Progress" ? "selected" : ""}>In Progress</option>
        <option ${t.status === "Completed" ? "selected" : ""}>Completed</option>
      </select>
    </div>
  `).join("");
}

function changeStatus(id, newStatus) {
  tasks.find(t => t.id === id).status = newStatus;
  localStorage.setItem("tasks", JSON.stringify(tasks)); // save
  render();
}