// Category filter for project lists (home page rows and /projects/ cards).
// Markup: <div class="pf-chips" data-pf-filter="TARGET_ID"> with buttons carrying data-cat;
// items inside #TARGET_ID carry data-cat. Elements with data-pf-section="KEY" (category
// headings on /projects/) are hidden when another category is selected.
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-pf-filter]").forEach(function (bar) {
    var target = document.getElementById(bar.getAttribute("data-pf-filter"));
    if (!target) return;
    bar.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-cat]");
      if (!btn) return;
      var cat = btn.getAttribute("data-cat");
      bar.querySelectorAll("button[data-cat]").forEach(function (b) {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      target.querySelectorAll("[data-cat]").forEach(function (el) {
        el.hidden = cat !== "all" && el.getAttribute("data-cat") !== cat;
      });
      target.querySelectorAll("[data-pf-section]").forEach(function (el) {
        el.hidden = cat !== "all" && el.getAttribute("data-pf-section") !== cat;
      });
    });
  });
});
