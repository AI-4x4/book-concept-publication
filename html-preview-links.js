(() => {
  if (location.hostname !== "htmlpreview.github.io") return;

  // HTML Preview treats every fragment as a link to the current document.
  const preview = location.origin + location.pathname;
  for (const link of document.querySelectorAll("a[data-preview-target]")) {
    const target = new URL(link.dataset.previewTarget, document.baseURI);
    if (target.hostname !== "raw.githubusercontent.com") {
      link.href = target.href;
    } else if (target.pathname.endsWith(".html")) {
      const fragment = target.hash;
      target.hash = "";
      link.href = preview + "?" + target.href + fragment;
    } else {
      const [owner, repo, ...path] = target.pathname.slice(1).split("/");
      link.href = "https://github.com/" + owner + "/" + repo + "/blob/" +
        path.join("/") + target.search + target.hash;
    }
  }

  // Let the viewer skip SVG links, whose href is not a string. Restore them
  // once the viewer has finished rewriting the regular HTML links.
  const xlink = "http://www.w3.org/1999/xlink";
  for (const link of document.querySelectorAll("svg a")) {
    const fragment = link.getAttributeNS(xlink, "href");
    if (fragment) link.setAttribute("href", preview + location.search + fragment);
  }

  // The preview replaces the document after the browser first resolves the hash.
  if (location.hash) {
    requestAnimationFrame(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    });
  }
})();
