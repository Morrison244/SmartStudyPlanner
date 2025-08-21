
// function for the timer
let h=document.getElementById('hour');
let m=document.getElementById('min');
let s=document.getElementById('sec');

function time(){

    const d=new Date();
    
    let ho=d.getHours();        
    let mi=d.getMinutes();    
    let se=d.getSeconds();
    
    h.innerHTML=ho;
    m.innerHTML=mi;
    s.innerHTML=se;
}

const myClock = setInterval(time, 1000);

//clearInterval(myClock);

// function for adding tasks

function showTaskForm() {
    document.getElementById("taskForm").style.display = "block";
}


function hideTaskForm() {
    document.getElementById("taskForm").style.display = "none";
}


function addTask() {
    const name = document.getElementById("taskName").value.trim();
    const date = document.getElementById("taskDate").value;

    if (!name || !date) {
        alert("Please enter both task name and date.");
        return;
    }

    const taskList = document.getElementById("taskList");
    const li = document.createElement("li");
    li.textContent = `${name} - Due: ${date}`;
    taskList.appendChild(li);


    document.getElementById("taskName").value = "";
    document.getElementById("taskDate").value = "";
    hideTaskForm();
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("addTaskBtn").addEventListener("click", showTaskForm);
    document.getElementById("cancelTaskBtn").addEventListener("click", hideTaskForm);
    document.getElementById("saveTaskBtn").addEventListener("click", addTask);
});
// Function to delete a task
function deleteTask(index) {
  // Use the .splice() method to remove one item from the tasks array at the specified index.
  tasks.splice(index, 1);

  // Update localStorage with the modified tasks array.
  localStorage.setItem("tasks", JSON.stringify(tasks));

  // Call renderTasks() to refresh the display, showing the list without the deleted item.
  renderTasks();
}

// Function to display all tasks from the array
function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = ''; // Clear the list before rendering to prevent duplicates

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = `${task.name} - Due: ${task.date}`;

    // Create a delete button for each task
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = 'x';
    deleteBtn.className = 'delete-btn';

    // Attach a click event listener to the delete button.
    // We use an arrow function to ensure the correct index is passed.
    deleteBtn.addEventListener('click', () => deleteTask(index));

    // Append the delete button to the list item
    li.appendChild(deleteBtn);

    // Append the list item to the task list
    taskList.appendChild(li);
  });
}

// (The rest of your code remains the same)
function hideTaskForm() {
  document.getElementById("taskForm").style.display = "none";
}

function addTask() {
  const name = document.getElementById("taskName").value.trim();
  const date = document.getElementById("taskDate").value;

  if (!name || !date) {
    alert("Please enter both task name and date.");
    return;
  }

  const newTask = {
    name: name,
    date: date
  };

  tasks.push(newTask);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  document.getElementById("taskName").value = "";
  document.getElementById("taskDate").value = "";
  hideTaskForm();

  renderTasks();
}

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

document.addEventListener("DOMContentLoaded", () => {
  renderTasks();
  const addTaskBtn = document.getElementById("addTaskBtn");
  if (addTaskBtn) {
    addTaskBtn.addEventListener("click", showTaskForm);
  }
  const cancelTaskBtn = document.getElementById("cancelTaskBtn");
  if (cancelTaskBtn) {
    cancelTaskBtn.addEventListener("click", hideTaskForm);
  }
  const saveTaskBtn = document.getElementById("saveTaskBtn");
  if (saveTaskBtn) {
    saveTaskBtn.addEventListener("click", addTask);
  }
});

function showTaskForm() {
  const taskForm = document.getElementById("taskForm");
  if (taskForm) {
    taskForm.style.display = "block";
  }
}
document.addEventListener("DOMContentLoaded", () => {
  const streakKey = "ssp:streakCount";
  const lastVisitKey = "ssp:lastVisit";
  
  let streak = parseInt(localStorage.getItem(streakKey)) || 0;
  let lastVisit = localStorage.getItem(lastVisitKey);

  const today = new Date();
  const todayDate = today.toDateString();

  if (lastVisit) {
    const lastDate = new Date(lastVisit);
    const diffDays = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      streak++; // consecutive day
    } else if (diffDays > 1) {
      streak = 1; // reset streak
    } 
    // diffDays === 0 → same day, streak unchanged
  } else {
    streak = 1; // first visit
  }

  // Save updates
  localStorage.setItem(streakKey, streak);
  localStorage.setItem(lastVisitKey, todayDate);

  // Update UI
  const streakNumber = document.getElementById("streakNumber");
  if (streakNumber) streakNumber.textContent = streak;
});
function checkRewards() {
  const streak = parseInt(localStorage.getItem("ssp:streakCount")) || 0;
    if (streak === 3) alert("🎉 You earned the 3-day streak badge!");
  if (streak === 1) alert("🔥 1 day in a row! Keep it up!");
  if (streak === 5) alert("🎉 You earned the 5-day streak badge!");
  if (streak === 10) alert("🔥 10 days in a row! Keep it up!");
}
function updateProgressTracker() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  document.getElementById("progressBar").style.width = percent + "%";
  document.getElementById("progressText").textContent = `${percent}% Complete`;
}

//📌 AI STUDY PLAN LOGIC
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const quickBtn = document.getElementById("quickPlanBtn") || document.getElementById("generateQuickBtn");
  const customBtn = document.getElementById("customPlanBtn") || document.getElementById("generateCustomBtn");
  const modal = document.getElementById("planModal");
  const overlay = document.getElementById("overlay");
  const closeBtn = document.querySelector(".close-btn");
  const responseBox = document.getElementById("aiPlanOutput");

  // ✅ Open modal with AI response
  function openModal(content) {
    responseBox.innerHTML = content;
    modal.style.display = "block";
    overlay.style.display = "block";
  }

  // ❌ Close modal
  function closeModal() {
    modal.style.display = "none";
    overlay.style.display = "none";
  }

  closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", closeModal);

  // 📌 Make modal draggable
  let offsetX, offsetY, isDragging = false;
  modal.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.clientX - modal.offsetLeft;
    offsetY = e.clientY - modal.offsetTop;
  });
  document.addEventListener("mousemove", (e) => {
    if (isDragging) {
      modal.style.left = e.clientX - offsetX + "px";
      modal.style.top = e.clientY - offsetY + "px";
    }
  });
  document.addEventListener("mouseup", () => {
    isDragging = false;
  });

  // 📌 Format output into cards
  function displayPlan(planText) {
    const planLines = planText.split("\n").filter(line => line.trim() !== "");
    openModal(planLines.map(line => `
      <div class="plan-card">${line.replace(/→/g, "➡️")}</div>
    `).join(""));
  }

  // ==============================
  // 🚀 QUICK PLAN
  // ==============================
  quickBtn?.addEventListener("click", async () => {
    openModal("⏳ Generating Quick Study Plan...");
    try {
      const res = await fetch("http://localhost:3000/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: "Create a clear daily study plan with time blocks, breaks, meals, and a motivational tip."
        })
      });
      const data = await res.json();
      displayPlan(data.response || "⚠️ No response from AI");
    } catch (err) {
      console.error(err);
      openModal("❌ Could not connect to AI.");
    }
  });

  // ==============================
  // 🚀 CUSTOM PLAN
  // ==============================
  customBtn?.addEventListener("click", async () => {
    const subjects = document.getElementById("subjects")?.value || "General subjects";
    const hours = document.getElementById("hours")?.value || "6";

    openModal("⏳ Generating Custom Study Plan...");
    try {
      const res = await fetch("http://localhost:3000/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Create a personalized study plan for a university student.
          Subjects: ${subjects}.
          Study hours available: ${hours}.
          Format with hourly blocks, short breaks, meals, and finish with motivation.`
        })
      });
      const data = await res.json();
      displayPlan(data.response || "⚠️ No response from AI");
    } catch (err) {
      console.error(err);
      openModal("❌ Could not connect to AI.");
    }
  });
});
const modal = document.getElementById("planModal");
const overlay = document.getElementById("overlay");
const closeBtn = modal.querySelector(".close-btn");
const header = modal.querySelector("h2");

// Restore saved state
const saved = JSON.parse(localStorage.getItem("planModal"));
if (saved) {
  modal.style.display = "flex";
  overlay.style.display = "block";
  modal.style.left = saved.left;
  modal.style.top = saved.top;
  modal.style.width = saved.width;
  modal.style.height = saved.height;
}

// Dragging logic
let offsetX = 0, offsetY = 0, isDown = false;
header.addEventListener("mousedown", (e) => {
  isDown = true;
  offsetX = e.clientX - modal.offsetLeft;
  offsetY = e.clientY - modal.offsetTop;
  document.addEventListener("mousemove", moveModal);
  document.addEventListener("mouseup", stopMove);
});

function moveModal(e) {
  if (!isDown) return;
  modal.style.left = (e.clientX - offsetX) + "px";
  modal.style.top = (e.clientY - offsetY) + "px";
}

function stopMove() {
  isDown = false;
  document.removeEventListener("mousemove", moveModal);
  document.removeEventListener("mouseup", stopMove);
  saveState();
}

// Save position/size
function saveState() {
  localStorage.setItem("planModal", JSON.stringify({
    left: modal.style.left,
    top: modal.style.top,
    width: modal.style.width,
    height: modal.style.height
  }));
}

// Save on resize
new ResizeObserver(saveState).observe(modal);

// Close button clears storage
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
  overlay.style.display = "none";
  localStorage.removeItem("planModal");
});
