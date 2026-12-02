(function () {
  var data = document.getElementById("question-data");
  var button = document.getElementById("ask-button");
  var text = document.getElementById("ask-question");
  var link = document.getElementById("ask-link");
  if (!data || !button || !text || !link) return;
  var items;
  try { items = JSON.parse(data.textContent); } catch (e) { return; }
  if (!items.length) return;
  var last = -1;
  function pick() {
    var i;
    do { i = Math.floor(Math.random() * items.length); } while (items.length > 1 && i === last);
    last = i;
    text.textContent = items[i].question;
    link.href = items[i].url;
    text.classList.remove("is-new");
    void text.offsetWidth;
    text.classList.add("is-new");
  }
  button.hidden = false;
  button.addEventListener("click", pick);
})();
