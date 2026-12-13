// Copy an address. The mailto and tel links work without this script.
(function () {
  var buttons = document.querySelectorAll(".copy");

  Array.prototype.forEach.call(buttons, function (button) {
    var text = button.getAttribute("data-copy");
    var label = button.textContent;

    function done() {
      button.textContent = "Copied";
      button.setAttribute("data-done", "true");
      window.setTimeout(function () {
        button.textContent = label;
        button.removeAttribute("data-done");
      }, 2000);
    }

    function fallbackCopy(value) {
      var field = document.createElement("textarea");
      field.value = value;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      try { document.execCommand("copy"); done(); } catch (err) { /* leave the address selectable */ }
      document.body.removeChild(field);
    }

    button.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {
          fallbackCopy(text);
        });
      } else {
        fallbackCopy(text);
      }
    });
  });
})();

// The switch: remember the choice, and say which way it will go next.
(function () {
  var root = document.documentElement;
  var button = document.getElementById("theme-toggle");
  if (!button) return;

  function paint() {
    var dark = root.getAttribute("data-theme") === "dark";
    button.setAttribute("aria-pressed", dark ? "true" : "false");
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) metas[i].setAttribute("content", dark ? "#16120e" : "#f9f3e6");
    button.setAttribute("aria-label", dark ? "Switch to the light printing" : "Switch to the dark printing");
  }

  button.addEventListener("click", function () {
    var dark = root.getAttribute("data-theme") === "dark";
    root.setAttribute("data-theme", dark ? "light" : "dark");
    try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch (err) {}
    paint();
  });

  paint();
})();

// A restrained entrance for the sections below the first screen. Skipped
// entirely when the reader has asked for less motion, or has no observer.
(function () {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var sections = document.querySelectorAll("main section");
  if (!sections.length) return;

  var fold = window.innerHeight * 0.85;
  var pending = [];
  for (var i = 0; i < sections.length; i++) {
    if (sections[i].getBoundingClientRect().top > fold) pending.push(sections[i]);
  }
  if (!pending.length) return;

  var observer = new IntersectionObserver(function (entries) {
    for (var j = 0; j < entries.length; j++) {
      if (entries[j].isIntersecting) {
        entries[j].target.classList.add("in");
        observer.unobserve(entries[j].target);
      }
    }
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.04 });

  for (var k = 0; k < pending.length; k++) {
    pending[k].classList.add("reveal");
    observer.observe(pending[k]);
  }
})();
