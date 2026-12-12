(function () {
  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".menu-toggle");
  var links = document.querySelectorAll(".nav-links a");

  if (!nav || !toggle) return;

  function setMenu(open) {
    nav.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }

  toggle.addEventListener("click", function () {
    setMenu(!nav.classList.contains("menu-open"));
  });

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setMenu(false);
  });
})();
