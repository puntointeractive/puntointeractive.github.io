// English or Turkish: ?lang=tr in the address wins (the game links with it), then the visitor's last choice, then the browser.
(function () {
  var root = document.documentElement;
  var asked = new URLSearchParams(location.search).get("lang");
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var browser = (navigator.language || "en").toLowerCase().indexOf("tr") === 0 ? "tr" : "en";
  var lang = asked === "tr" || asked === "en" ? asked : saved === "tr" || saved === "en" ? saved : browser;

  function set(next) {
    lang = next;
    root.lang = next;
    var title = root.getAttribute("data-title-" + next);
    if (title) document.title = title;
    document.querySelectorAll(".langs button").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.value === next));
    });
  }

  set(lang);
  document.addEventListener("DOMContentLoaded", function () {
    set(lang);
    document.querySelectorAll(".langs button").forEach(function (button) {
      button.addEventListener("click", function () {
        set(button.value);
        try { localStorage.setItem("lang", button.value); } catch (e) {}
      });
    });
    var sky = document.querySelector(".stars");
    if (sky) {
      for (var i = 0; i < 40; i++) {
        var star = document.createElement("i");
        star.style.left = (Math.random() * 100).toFixed(1) + "%";
        star.style.top = (Math.random() * 46).toFixed(1) + "%";
        star.style.animationDelay = (Math.random() * 4).toFixed(2) + "s";
        sky.appendChild(star);
      }
    }
  });
})();
