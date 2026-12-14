const loginView = document.getElementById("loginView");
const dashboardView = document.getElementById("dashboardView");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");

function showDashboard() {
  loginView.classList.add("hidden");
  dashboardView.classList.remove("hidden");
  loadDashboard();
}
function showLogin() {
  dashboardView.classList.add("hidden");
  loginView.classList.remove("hidden");
}
async function loadDashboard() {
  const response = await fetch("/api/dashboard");
  if (response.status === 401) return showLogin();
  const data = await response.json();
  document.getElementById("engineList").innerHTML = data.engines.map(engine => `
    <article class="panel engine">
      <div class="engine-top"><div class="engine-icon">D</div><span class="status">${escapeHtml(engine.status)}</span></div>
      <h3>${escapeHtml(engine.name)}</h3>
      <p>Instance ID: ${escapeHtml(engine.id)}</p>
    </article>`).join("");
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
loginForm.addEventListener("submit", async event => {
  event.preventDefault();
  loginError.textContent = "";
  const form = new FormData(loginForm);
  const response = await fetch("/api/login", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({username: form.get("username"), password: form.get("password")})
  });
  const result = await response.json();
  if (!response.ok) {
    loginError.textContent = result.error || "Login failed.";
    return;
  }
  loginForm.reset();
  showDashboard();
});
document.getElementById("logoutButton").addEventListener("click", async () => {
  await fetch("/api/logout", {method:"POST"});
  showLogin();
});
(async () => {
  const response = await fetch("/api/me");
  if (response.ok) showDashboard();
})();
