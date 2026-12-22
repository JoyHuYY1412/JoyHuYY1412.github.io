/* Universal Collapsible Sidebar Toggle for Blog Posts */
(function() {
  var STORAGE_KEY = "xh_blog_sidebar";

  // Restore saved state before first paint (supports URL ?sidebar=collapsed for testing/sharing)
  try {
    var params = new URLSearchParams(window.location.search);
    var qState = params.get("sidebar");
    var saved = (qState === "collapsed" || qState === "expanded") ? qState : localStorage.getItem(STORAGE_KEY);
    if (saved === "collapsed") {
      document.documentElement.setAttribute("data-sidebar", "collapsed");
    }
  } catch (e) {}

  function syncToggleUI(btn) {
    if (!btn) return;
    var collapsed = document.documentElement.getAttribute("data-sidebar") === "collapsed";
    var isEn = document.documentElement.getAttribute("data-lang") === "en";
    var label = collapsed
      ? (isEn ? "Show sidebar" : "展开侧边栏")
      : (isEn ? "Hide sidebar (full-width reading)" : "收起侧边栏（全屏阅读）");
    btn.title = label;
    btn.setAttribute("aria-label", label);
    btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
  }

  function toggleSidebar(btn) {
    var collapsed = document.documentElement.getAttribute("data-sidebar") === "collapsed";
    if (collapsed) {
      document.documentElement.removeAttribute("data-sidebar");
      try { localStorage.setItem(STORAGE_KEY, "expanded"); } catch (e) {}
    } else {
      document.documentElement.setAttribute("data-sidebar", "collapsed");
      try { localStorage.setItem(STORAGE_KEY, "collapsed"); } catch (e) {}
    }
    syncToggleUI(btn);
  }

  function mountToggle() {
    if (!document.querySelector("header.blog-sidebar")) return;
    var btn = document.getElementById("sidebar-toggle");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "sidebar-toggle";
      btn.className = "sidebar-toggle";
      btn.innerHTML =
        '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" ' +
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M10.5 3.5L6 8l4.5 4.5" /></svg>';
      document.body.appendChild(btn);
    }
    btn.onclick = function() { toggleSidebar(btn); };
    syncToggleUI(btn);

    // Keep tooltip synced when language switches
    var obs = new MutationObserver(function() { syncToggleUI(btn); });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang", "data-sidebar"] });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountToggle);
  } else {
    mountToggle();
  }
})();
