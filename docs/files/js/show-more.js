// Research page: long project descriptions show the first few lines with a "Show more" toggle.
(function () {
  document.querySelectorAll(".proj-text").forEach(function (t) {
    var kids = Array.prototype.slice.call(t.children).filter(function (el) {
      return !el.classList.contains("proj-title") && !el.classList.contains("proj-meta") &&
             !el.querySelector(".proj-title");
    });
    if (!kids.length) return;
    var box = document.createElement("div");
    box.className = "proj-abstract";
    kids[0].parentNode.insertBefore(box, kids[0]);
    kids.forEach(function (k) { box.appendChild(k); });
    if (box.scrollHeight <= 190) return; // short enough: show it all
    box.classList.add("collapsed");
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "show-more"; btn.textContent = "Show more";
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", function () {
      var open = box.classList.toggle("collapsed") === false;
      btn.textContent = open ? "Show less" : "Show more";
      btn.setAttribute("aria-expanded", String(open));
      if (!open) t.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
    box.parentNode.insertBefore(btn, box.nextSibling);
  });
})();
