// Renders ./log.md into #log. Needs marked and DOMPurify loaded first.
// Every "## " heading in log.md starts a new entry. data-src="../log.md" reads it from elsewhere.
// <div id="log" data-style="boxes"> splits the entries into separate .ms-box boxes
// (used by the themed logbook); otherwise the Markdown is rendered as one article.
(async function () {
  const host = document.getElementById("log");
  if (!host) return;

  let text;
  try {
    const res = await fetch(host.dataset.src || "log.md", { cache: "no-cache" });
    if (!res.ok) throw new Error(res.status);
    text = await res.text();
  } catch (e) {
    host.textContent = "Could not load log.md.";
    return;
  }

  const tpl = document.createElement("template");
  if (window.marked && window.DOMPurify) {
    tpl.innerHTML = DOMPurify.sanitize(marked.parse(text, { gfm: true, breaks: true }));
  } else {
    const pre = document.createElement("pre");
    pre.textContent = text;
    tpl.content.append(pre);
  }

  host.replaceChildren();
  tpl.content.querySelectorAll("h1").forEach(h => h.remove());   // the page already has a title

  if (host.dataset.style !== "boxes") {
    host.append(tpl.content);
  } else {
    let body = null;
    const box = title => {
      const b = document.createElement("div");
      b.className = "ms-box";
      const date = title.match(/^\d{4}-\d{2}-\d{2}/);
      if (date) b.id = date[0];                            // lets other pages link to an entry
      const bar = document.createElement("div");
      bar.className = "bar";
      bar.textContent = title;
      body = document.createElement("div");
      body.className = "body";
      b.append(bar, body);
      host.append(b);
    };
    [...tpl.content.childNodes].forEach(node => {
      if (node.nodeName === "H1") return;                 // page already has a title
      if (node.nodeName === "H2") { box(node.textContent); return; }
      if (node.nodeType === Node.TEXT_NODE && !node.textContent.trim()) return;
      if (!body) box("About this logbook");
      body.append(node);
    });
  }

  if (typeof window.onLogRendered === "function") window.onLogRendered(host);
})();
