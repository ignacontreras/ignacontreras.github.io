/**
 * Theme toggle (day / night), remembered per browser.
 */
(function () {
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function (event) {
      event.preventDefault();
      var next = (root.getAttribute("data-theme") || "light") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
    });
  }
})();

/**
 * Top bar gains a solid backing once the page scrolls.
 */
(function () {
  var bar = document.getElementById("topbar");
  if (!bar) return;
  function update() {
    bar.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  update();
  window.addEventListener("scroll", update, { passive: true });
})();

/**
 * Highlight the top bar link of the section currently on screen.
 */
(function () {
  var bar = document.getElementById("topbar");
  var links = Array.prototype.slice.call(document.querySelectorAll(".topnav [data-section]"));
  var sections = links
    .map(function (link) {
      return document.getElementById(link.getAttribute("data-section"));
    })
    .filter(Boolean);
  if (!bar || !sections.length) return;

  function update() {
    var line = bar.offsetHeight + window.innerHeight * 0.25;
    var current = sections[0].id;
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= line) current = section.id;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      current = sections[sections.length - 1].id;
    }
    links.forEach(function (link) {
      var active = link.getAttribute("data-section") === current;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
})();
