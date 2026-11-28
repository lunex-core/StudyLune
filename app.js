const navButtons = [...document.querySelectorAll(".nav-item[data-page]")];
const pages = [...document.querySelectorAll(".page-view")];
const crumb = document.getElementById("crumb");
const sidebar = document.getElementById("sidebar");

function showPage(pageName) {
  pages.forEach(page => page.classList.toggle("active", page.id === `page-${pageName}`));
  navButtons.forEach(button => button.classList.toggle("active", button.dataset.page === pageName));
  const active = navButtons.find(button => button.dataset.page === pageName);
  crumb.textContent = active ? active.textContent.trim().toUpperCase() : pageName.toUpperCase();
  sidebar.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach(button => button.addEventListener("click", () => showPage(button.dataset.page)));
document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.go));
});
document.getElementById("menuToggle").addEventListener("click", () => sidebar.classList.toggle("open"));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") sidebar.classList.remove("open");
});
