// Crime Analysis Dashboard - Stage 1
// All data below is static sample data (no backend yet).

// ---- Chart 1: Crime Trends (line chart) ----
var trendCanvas = document.getElementById("trendChart");

new Chart(trendCanvas, {
  type: "line",
  data: {
    labels: ["January", "February", "March", "April", "May", "June"],
    datasets: [{
      label: "Crime Cases",
      data: [820, 920, 760, 1050, 980, 1180],
      borderColor: "#1a56db",
      backgroundColor: "#1a56db",
      pointRadius: 3,
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, grid: { color: "#eef0f3" } },
      x: { grid: { display: false } }
    }
  }
});

// ---- Chart 2: Crime Categories (bar chart) ----
var categoryCanvas = document.getElementById("categoryChart");

new Chart(categoryCanvas, {
  type: "bar",
  data: {
    labels: ["Theft", "Assault", "Fraud", "Burglary", "Other"],
    datasets: [{
      label: "Cases",
      data: [1250, 920, 680, 540, 430],
      backgroundColor: "#3b7ddd"
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, grid: { color: "#eef0f3" } },
      x: { grid: { display: false } }
    }
  }
});

// ---- Sidebar menu highlight (visual only, no page change yet) ----
var menuItems = document.querySelectorAll(".menu-item");

for (var i = 0; i < menuItems.length; i++) {
  menuItems[i].addEventListener("click", function (event) {
    event.preventDefault();
    for (var j = 0; j < menuItems.length; j++) {
      menuItems[j].classList.remove("active");
    }
    this.classList.add("active");
  });
}

// ---- Notification bell (simple message) ----
document.getElementById("bellBtn").addEventListener("click", function () {
  alert("No new notifications.");
});

// ---- Search box (not connected to data yet) ----
document.getElementById("searchInput").addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    alert("Search will be added in the next stage.");
  }
});
