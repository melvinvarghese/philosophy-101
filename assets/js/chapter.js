// Chapter page helpers: share the question, and arrow keys for previous/next.
(function () {
  // Share this question (native share sheet where available, otherwise copy).
  var button = document.getElementById("share-button");
  var label = document.getElementById("share-label");
  var question = document.getElementById("question-text");
  if (button && label && question) {
    var url = window.location.href.split("#")[0];
    var text = question.textContent.trim();
    var canShare = typeof navigator.share === "function";
    var canCopy = navigator.clipboard && typeof navigator.clipboard.writeText === "function";
    if (canShare || canCopy) {
      button.hidden = false;
      if (!canShare) label.textContent = "Copy this question";
      var original = label.textContent;
      button.addEventListener("click", function () {
        if (canShare) {
          navigator.share({ title: document.title, text: text, url: url }).catch(function () {});
          return;
        }
        navigator.clipboard.writeText(text + "\n" + url).then(function () {
          label.textContent = "Copied with a link";
          window.setTimeout(function () { label.textContent = original; }, 2400);
        }, function () {
          label.textContent = "Couldn't copy. Select the text instead.";
        });
      });
    }
  }

  // Left and right arrow keys move between chapters.
  document.addEventListener("keydown", function (event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    var target = event.target;
    if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
    var rel = event.key === "ArrowLeft" ? "prev" : event.key === "ArrowRight" ? "next" : null;
    if (!rel) return;
    var link = document.querySelector('.next-cards a[rel="' + rel + '"]');
    if (link) {
      link.click();
    }
  });
})();
