// Deals a random question card on the home page: once on every load,
// and again whenever "Draw another card" is pressed.
// Loaded right after the card (not deferred), so the first card is
// chosen before the page paints and the server-rendered one never flashes.
(function () {
  var data = document.getElementById("chapter-data");
  var button = document.getElementById("ask-button");
  var card = document.getElementById("ask-card");
  var text = document.getElementById("ask-question");
  var idea = document.getElementById("ask-idea");
  var volume = document.getElementById("ask-volume");
  var link = document.getElementById("ask-link");
  if (!data || !button || !card || !text || !link) return;
  var items;
  try { items = JSON.parse(data.textContent); } catch (e) { return; }
  items = items.filter(function (item) { return item.question; });
  if (!items.length) return;

  var STORAGE_KEY = "p101-last-card";
  var indices = card.querySelectorAll('[data-ask="index"]');
  var current = -1;

  function lastSeen() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function remember(url) {
    try { window.localStorage.setItem(STORAGE_KEY, url); } catch (e) { /* private mode */ }
  }

  function randomIndex(avoidUrl) {
    var i;
    var tries = 0;
    do {
      i = Math.floor(Math.random() * items.length);
      tries++;
    } while (items.length > 1 && (i === current || items[i].url === avoidUrl) && tries < 50);
    return i;
  }

  function show(i, animate) {
    current = i;
    var item = items[i];
    card.style.setProperty("--stock", item.stock);
    card.style.setProperty("--stock-ink", item.ink);
    for (var n = 0; n < indices.length; n++) indices[n].textContent = item.index;
    text.textContent = item.question;
    if (idea) idea.textContent = item.idea || "";
    if (volume) volume.textContent = item.volume || "";
    link.textContent = item.title;
    link.href = item.url;
    remember(item.url);
    if (animate) {
      card.classList.remove("is-dealt");
      void card.offsetWidth;
      card.classList.add("is-dealt");
    }
  }

  // A new card on every visit, never the one shown last time.
  show(randomIndex(lastSeen()), true);

  button.hidden = false;
  button.addEventListener("click", function () {
    show(randomIndex(null), true);
  });
})();
