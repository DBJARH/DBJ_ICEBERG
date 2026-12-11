/* dbj-lightbox.js
 *
 * Tap or click an image in the page body, it opens large over the page.
 * Tap anywhere or press Escape to close.
 *
 * An image wrapped in a link to an image file (the no-JS "tap to enlarge"
 * fallback) opens here too, instead of in a new tab. A link to anything else
 * stays a link.
 *
 * No dependencies. Opt-in: loaded only when lightbox = true, see
 * layouts/_partials/extend_footer.html.
 *
 * Opt out for one image with class="no-lightbox" on the <img>.
 *
 * (c) 2026 by dbj@dbj.org | MIT license
 */
(function () {
  "use strict";

  var SELECTOR = ".post-content img, .md-content img";
  var overlay = null;

  function close() {
    if (!overlay) return;
    overlay.remove();
    overlay = null;
    document.removeEventListener("keydown", onKey);
  }

  function onKey(e) {
    if (e.key === "Escape") close();
  }

  function open(img, src) {
    close();

    overlay = document.createElement("div");
    overlay.className = "dbj-lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", img.alt || "image");

    var big = document.createElement("img");
    // A link gives the full-size file; a bare image gives what it displays.
    big.src = src || img.currentSrc || img.src;
    big.alt = img.alt || "";
    overlay.appendChild(big);

    overlay.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    document.body.appendChild(overlay);
  }

  // An <a> whose href is an image file. That is the no-JS fallback for
  // "tap to enlarge", so the lightbox takes it over rather than letting the
  // browser open a new tab.
  function linksToImage(a) {
    return a && /\.(png|jpe?g|gif|webp|avif|svg)(\?.*)?$/i.test(a.getAttribute("href") || "");
  }

  function wire() {
    var imgs = document.querySelectorAll(SELECTOR);
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (img.classList.contains("no-lightbox")) continue;

      var a = img.closest("a");
      if (a) {
        // A link to anything but an image is a real link. Leave it alone.
        if (!linksToImage(a)) continue;
        a.classList.add("dbj-zoomable");
        a.addEventListener("click", function (e) {
          // Modified clicks still belong to the browser: new tab, download,
          // whatever the reader asked for.
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
          e.preventDefault();
          var inner = e.currentTarget.querySelector("img");
          open(inner || e.currentTarget, e.currentTarget.href);
        });
        continue;
      }

      img.classList.add("dbj-zoomable");
      img.addEventListener("click", function (e) {
        open(e.currentTarget);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wire);
  } else {
    wire();
  }
})();
