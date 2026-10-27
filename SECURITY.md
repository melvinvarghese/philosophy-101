# Security and privacy

This site contains no authentication, server API, remote database, analytics, or secret-bearing client integration. Search fetches only the site’s own static JSON. Notes, bookmarks, and reading marks are stored in the current browser’s localStorage, without encryption or synchronization. Any script running on the same origin can potentially access local storage. Avoid sensitive information and export before clearing site data.

Templates and Markdown are trusted repository inputs; the build permits authored HTML. Do not render untrusted user-submitted Markdown with this generator. Browser notes and searches are inserted using textContent. Local storage is schema-limited and length-limited. The local preview server is for development, not an internet-facing backend.

Report a vulnerability privately using the repository owner’s GitHub contact or private vulnerability reporting if enabled. Do not post secrets in a public issue. Reproduce without real personal data and include affected files, impact, and a minimal example.
