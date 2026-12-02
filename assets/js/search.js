// Filters the server-rendered chapter list as you type.
// Without JavaScript the full list still shows, so nothing is lost.
(function () {
  var input = document.getElementById("search-input");
  var status = document.getElementById("search-status");
  var empty = document.getElementById("search-empty");
  var results = document.querySelectorAll("#search-results .search-result");
  if (!input || !results.length) return;

  var total = results.length;

  function normalise(text) {
    return text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  var haystacks = [];
  for (var i = 0; i < results.length; i++) {
    haystacks.push(normalise(results[i].getAttribute("data-search") || ""));
  }

  function run() {
    var words = normalise(input.value).trim().split(/\s+/).filter(Boolean);
    var shown = 0;
    for (var i = 0; i < results.length; i++) {
      var match = words.every(function (word) { return haystacks[i].indexOf(word) !== -1; });
      results[i].hidden = !match;
      if (match) shown++;
    }
    if (!words.length) {
      status.textContent = total + " chapters";
    } else {
      status.textContent = shown === 1 ? "1 chapter matches" : shown + " chapters match";
    }
    empty.hidden = shown !== 0;
  }

  var params = new URLSearchParams(window.location.search);
  if (params.get("q")) input.value = params.get("q");

  input.addEventListener("input", function () {
    run();
    var url = new URL(window.location.href);
    if (input.value.trim()) url.searchParams.set("q", input.value.trim());
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  });

  document.querySelector(".search-form").addEventListener("submit", function (event) {
    event.preventDefault();
    run();
  });

  run();
  if (!params.get("q")) input.focus();
})();
