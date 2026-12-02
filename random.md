---
layout: page
title: Random card
description: Jump to a random chapter of Philosophy 101.
permalink: /random/
---

# Drawing a random card…

If nothing happens, [search all chapters]({{ '/search/' | relative_url }}) instead.

{% include chapter-data.html %}
<script>
  (function () {
    try {
      var items = JSON.parse(document.getElementById("chapter-data").textContent);
      var read = [];
      try { read = JSON.parse(localStorage.getItem("p101-read")) || []; } catch (e) {}
      var unread = items.filter(function (item) { return read.indexOf(item.url) === -1; });
      var pool = unread.length ? unread : items;
      window.location.replace(pool[Math.floor(Math.random() * pool.length)].url);
    } catch (e) { /* fall back to the link above */ }
  })();
</script>
