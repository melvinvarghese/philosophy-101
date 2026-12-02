// Remembers which chapters a visitor has read, in this browser only.
// A chapter counts as read once its question card scrolls into view.
// Read chapters get a tick wherever they are listed, each deck shows
// "n of m read", and the home page offers to pick up where you left off.
(function () {
  var READ_KEY = "p101-read";
  var LAST_KEY = "p101-last-read";

  function get(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function set(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
  }
  function norm(path) {
    return path.replace(/index\.html$/, "").replace(/\/?$/, "/");
  }
  function pathOf(href) {
    try { return norm(new URL(href, window.location.href).pathname); } catch (e) { return ""; }
  }

  var read;
  try { read = JSON.parse(get(READ_KEY)) || []; } catch (e) { read = []; }

  // 1. On a chapter page, mark it read when the question comes into view.
  var chapter = document.querySelector(".chapter");
  if (chapter) {
    var here = norm(window.location.pathname);
    var markRead = function () {
      if (read.indexOf(here) === -1) {
        read.push(here);
        set(READ_KEY, JSON.stringify(read));
      }
      set(LAST_KEY, here);
    };
    var target = document.querySelector(".qcard--dealt") || document.querySelector(".next-cards");
    var marked = false;
    var check = function () {
      if (marked || !target) return;
      var rect = target.getBoundingClientRect();
      var visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
      if (visible >= Math.min(rect.height, window.innerHeight) * 0.35) {
        marked = true;
        markRead();
        window.removeEventListener("scroll", check);
        window.removeEventListener("resize", check);
      }
    };
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    check();
    // Moving on to the next card also counts as having read this one.
    var nextLinks = document.querySelectorAll(".next-card");
    for (var n = 0; n < nextLinks.length; n++) {
      nextLinks[n].addEventListener("click", function () {
        if (!marked) { marked = true; markRead(); }
      });
    }
  }

  // 2. Tick read chapters in every list.
  var tracked = document.querySelectorAll("[data-track]");
  for (var i = 0; i < tracked.length; i++) {
    if (read.indexOf(pathOf(tracked[i].href)) !== -1) {
      tracked[i].classList.add("is-read");
      var note = document.createElement("span");
      note.className = "visually-hidden";
      note.textContent = " (read)";
      tracked[i].appendChild(note);
    }
  }

  // 3. "n of m read" for each deck. Uses the full chapter list when the page
  //    has it (the home page only lists the first few chapters of each deck).
  var allChapters = [];
  var dataNode = document.getElementById("chapter-data");
  if (dataNode) {
    try { allChapters = JSON.parse(dataNode.textContent); } catch (e) { allChapters = []; }
  }
  var counters = document.querySelectorAll("[data-progress]");
  for (var c = 0; c < counters.length; c++) {
    var total = 0;
    var done = 0;
    var volumeId = counters[c].getAttribute("data-volume");
    if (volumeId && allChapters.length) {
      for (var a = 0; a < allChapters.length; a++) {
        if (allChapters[a].volumeId !== volumeId) continue;
        total++;
        if (read.indexOf(norm(allChapters[a].url)) !== -1) done++;
      }
    } else {
      var scope = counters[c].closest("[data-progress-scope]");
      if (!scope) continue;
      total = scope.querySelectorAll("[data-track]").length;
      done = scope.querySelectorAll("[data-track].is-read").length;
    }
    if (done) {
      counters[c].textContent = done === total ? "All " + total + " read" : done + " of " + total + " read";
      counters[c].hidden = false;
    }
  }

  // 4. Home page: pick up where you left off.
  var resume = document.getElementById("continue");
  var resumeLink = document.getElementById("continue-link");
  var last = get(LAST_KEY);
  if (resume && resumeLink && allChapters.length && last) {
    var items = allChapters;
    var start = -1;
    for (var k = 0; k < items.length; k++) {
      if (norm(items[k].url) === last) { start = k; break; }
    }
    if (start !== -1) {
      for (var step = 1; step <= items.length; step++) {
        var next = items[(start + step) % items.length];
        if (read.indexOf(norm(next.url)) === -1) {
          resumeLink.href = next.url;
          resumeLink.textContent = next.title;
          resume.hidden = false;
          break;
        }
      }
    }
  }
})();
