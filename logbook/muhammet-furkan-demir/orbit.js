(() => {
  const dateLabel = date => new Intl.DateTimeFormat("en-GB", {
    day: "2-digit", month: "short", year: "numeric"
  }).format(new Date(date.slice(0, 10) + "T12:00:00"));

  const node = (tag, className, content) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.textContent = content;
    return element;
  };

  async function loadSummaries() {
    const list = document.getElementById("summaries");
    if (!list) return;
    try {
      const response = await fetch("log.md", { cache: "no-cache" });
      if (!response.ok) throw new Error(response.status);
      const text = await response.text();
      const entries = text.split(/^## /m).slice(1).map(chunk => {
        const [heading, ...lines] = chunk.split("\n");
        const match = heading.trim().match(/^(\d{4}-\d{2}-\d{2})\s+-\s+(.+)$/);
        if (!match) return null;
        const first = lines.find(line => /^-\s+/.test(line)) || "";
        const summary = first.replace(/^-\s+/, "")
          .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*`]/g, "").trim();
        return { date: match[1], title: match[2], summary };
      }).filter(Boolean);
      document.querySelector("[data-entry-count]").textContent = entries.length;
      list.replaceChildren();
      for (const entry of entries.slice(0, 5)) {
        const item = node("li", "timeline-item");
        const time = node("time", "", dateLabel(entry.date));
        time.dateTime = entry.date;
        const title = node("a", "entry-title", entry.title);
        title.href = "entries/#" + entry.date;
        const summary = node("p", "", entry.summary);
        item.append(time, title, summary);
        list.append(item);
      }
      if (!entries.length) list.append(node("li", "", "No entries yet."));
    } catch {
      list.replaceChildren(node("li", "", "Could not load log.md."));
    }
  }

  async function loadCommits() {
    const lists = [...document.querySelectorAll(".commit-list[data-repo]")];
    if (!lists.length) return;
    try {
      const response = await fetch(lists[0].dataset.src || "commits.json", { cache: "no-cache" });
      if (!response.ok) throw new Error(response.status);
      const commits = await response.json();
      for (const list of lists) {
        const repo = list.dataset.repo;
        const records = commits.filter(commit => commit.repo === repo);
        const limit = Number(list.dataset.limit) || records.length;
        document.querySelectorAll('[data-count="' + repo + '"]').forEach(el => {
          el.textContent = records.length;
        });
        list.replaceChildren();
        for (const commit of records.slice(0, limit)) {
          const item = node("li", "commit");
          const link = node("a", "", commit.subject);
          link.href = commit.url;
          const meta = node("div", "commit-meta");
          const date = node("time", "", dateLabel(commit.date));
          date.dateTime = commit.date;
          meta.append(node("code", "", commit.hash), date);
          item.append(link, meta);
          list.append(item);
        }
        if (!records.length) list.append(node("li", "muted", "No commits recorded yet."));
      }
    } catch {
      for (const list of lists) list.replaceChildren(node("li", "", "Could not load commits.json."));
    }
  }

  // The shared Markdown renderer calls this after producing date-addressable entry boxes.
  window.onLogRendered = host => {
    const index = document.getElementById("entry-index");
    if (!index) return;
    for (const box of host.querySelectorAll(".ms-box[id]")) {
      const item = node("li");
      const title = box.querySelector(".bar").textContent;
      const link = node("a", "", title);
      link.href = "#" + box.id;
      item.append(link);
      index.append(item);
    }
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  };

  loadSummaries();
  loadCommits();
})();
