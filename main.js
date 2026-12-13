// Copy the email address. The mailto link works without this script.
(function () {
  var button = document.querySelector(".copy");
  if (!button) return;

  var email = button.getAttribute("data-copy");
  var label = button.textContent;

  function done() {
    button.textContent = "Copied";
    button.setAttribute("data-done", "true");
    window.setTimeout(function () {
      button.textContent = label;
      button.removeAttribute("data-done");
    }, 2000);
  }

  function fallbackCopy(text) {
    var field = document.createElement("textarea");
    field.value = text;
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
      navigator.clipboard.writeText(email).then(done, function () {
        fallbackCopy(email);
      });
    } else {
      fallbackCopy(email);
    }
  });
})();
