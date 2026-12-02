(function () {
  var data = document.getElementById("question-data");
  var button = document.getElementById("ask-button");
  var card = document.getElementById("ask-card");
  var text = document.getElementById("ask-question");
  var link = document.getElementById("ask-link");
  if (!data || !button || !card || !text || !link) return;
  var items;
  try { items = JSON.parse(data.textContent); } catch (e) { return; }
  if (!items.length) return;
  var indices = card.querySelectorAll('[data-ask="index"]');
  var current = -1;
  for (var k = 0; k < items.length; k++) {
    if (link.getAttribute("href") === items[k].url) current = k;
  }
  function pick() {
    var i;
    do { i = Math.floor(Math.random() * items.length); } while (items.length > 1 && i === current);
    current = i;
    var item = items[i];
    card.style.setProperty("--stock", item.stock);
    card.style.setProperty("--stock-ink", item.ink);
    for (var n = 0; n < indices.length; n++) indices[n].textContent = item.index;
    text.textContent = item.question;
    link.textContent = item.title;
    link.href = item.url;
    card.classList.remove("is-dealt");
    void card.offsetWidth;
    card.classList.add("is-dealt");
  }
  button.hidden = false;
  button.addEventListener("click", pick);
})();
