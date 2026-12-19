(() => {
  const fullDateFmt = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit", month: "short", year: "numeric"
  });
  const monthFmt = new Intl.DateTimeFormat("en-GB", {
    month: "short", year: "numeric"
  });

  const formatDate = value => {
    if (/^\d{4}-\d{2}-\d{2}/.test(value)) {
      return fullDateFmt.format(new Date(value.slice(0, 10) + "T12:00:00"));
    }
    if (/^\d{4}-\d{2}$/.test(value)) {
      return monthFmt.format(new Date(value + "-15T12:00:00"));
    }
    return value;
  };

  const entrySlug = heading => {
    const full = heading.match(/^(\d{4}-\d{2}-\d{2})/);
    if (full) return full[1];
    const ym = heading.match(/^(\d{4}-\d{2})/);
    if (ym) return ym[1];
    return heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "entry";
  };

  const parseHeading = raw => {
    const heading = raw.trim();
    const parts = heading.split(/\s+-\s+/);
    if (parts.length >= 2) {
      const datePart = parts[0].trim();
      const titlePart = parts.slice(1).join(" - ").trim();
      const rangeMatch = datePart.match(/^(\d{4}-\d{2}-\d{2})\s+to\s+(\d{4}-\d{2}-\d{2})$/);
      if (rangeMatch) {
        return {
          id: rangeMatch[1],
          dateTime: rangeMatch[1],
          dateLabel: formatDate(rangeMatch[1]) + " – " + formatDate(rangeMatch[2]),
          title: titlePart
        };
      }
      if (/^\d{4}-\d{2}-\d{2}$/.test(datePart) || /^\d{4}-\d{2}$/.test(datePart)) {
        return {
          id: datePart,
          dateTime: datePart,
          dateLabel: formatDate(datePart),
          title: titlePart
        };
      }
    }
    return {
      id: entrySlug(heading),
      dateTime: "",
      dateLabel: "",
      title: heading
    };
  };

  const node = (tag, className, content) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (content) el.textContent = content;
    return el;
  };

  async function loadSummaries() {
    const list = document.getElementById("summaries");
    const countEl = document.querySelector("[data-entry-count]");
    if (!list && !countEl) return;

    try {
      const response = await fetch("log.md", { cache: "no-cache" });
      if (!response.ok) throw new Error(response.status);
      const text = await response.text();
      const entries = text.split(/^## /m).slice(1).map(chunk => {
        const [heading, ...lines] = chunk.split("\n");
        const meta = parseHeading(heading);
        const first = lines.find(line => /^\s*-\s+/.test(line)) || "";
        const summary = first
          .replace(/^\s*-\s+/, "")
          .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
          .replace(/[*`]/g, "")
          .trim();
        return { ...meta, summary };
      }).filter(entry => entry.title);

      if (countEl) countEl.textContent = String(entries.length).padStart(2, "0");
      if (!list) return;

      list.replaceChildren();
      for (const entry of entries.slice(0, 5)) {
        const item = node("li", "timeline-item");
        if (entry.dateLabel) {
          const time = node("time", "", entry.dateLabel);
          if (entry.dateTime) time.dateTime = entry.dateTime;
          item.append(time);
        }
        const title = node("a", "entry-title", entry.title);
        title.href = "entries/#" + entry.id;
        item.append(title);
        if (entry.summary) item.append(node("p", "", entry.summary));
        list.append(item);
      }
      if (!entries.length) list.append(node("li", "muted", "No entries yet."));
    } catch {
      if (list) list.replaceChildren(node("li", "muted", "Could not load log.md."));
    }
  }

  async function loadCommits() {
    const lists = [...document.querySelectorAll(".commit-list[data-repo]")];
    if (!lists.length) return;

    try {
      const src = lists[0].dataset.src || "commits.json";
      const response = await fetch(src, { cache: "no-cache" });
      if (!response.ok) throw new Error(response.status);
      const commits = await response.json();

      for (const list of lists) {
        const repo = list.dataset.repo;
        const records = commits.filter(commit => commit.repo === repo);
        const limit = Number(list.dataset.limit) || records.length;

        document.querySelectorAll('[data-count="' + repo + '"]').forEach(el => {
          el.textContent = String(records.length).padStart(2, "0");
        });

        list.replaceChildren();
        for (const commit of records.slice(0, limit)) {
          const item = node("li", "commit");
          const link = node("a", "", commit.subject);
          link.href = commit.url;
          const meta = node("div", "commit-meta");
          const date = node("time", "", formatDate(commit.date));
          date.dateTime = commit.date;
          meta.append(node("code", "", commit.hash), date);
          item.append(link, meta);
          list.append(item);
        }
        if (!records.length) list.append(node("li", "muted", "No commits recorded yet."));
      }
    } catch {
      for (const list of lists) list.replaceChildren(node("li", "muted", "Could not load commits.json."));
    }
  }

  // Must be defined before ../../logbook.js executes on entries/index.html.
  window.onLogRendered = host => {
    const index = document.getElementById("entry-index");
    const filter = document.getElementById("entry-filter");
    const boxes = [...host.querySelectorAll(".ms-box")];
    const items = [];

    for (const box of boxes) {
      const bar = box.querySelector(".bar");
      const title = bar ? bar.textContent.trim() : "";
      if (!box.id) box.id = entrySlug(title);
      if (index && title) {
        const item = node("li");
        const link = node("a", "", title);
        link.href = "#" + box.id;
        item.append(link);
        index.append(item);
        items.push({ box, item, text: (title + " " + box.textContent).toLowerCase() });
      }
    }

    if (filter && items.length) {
      const emptyMsg = node("div", "filter-empty", "No log entries match your filter.");
      emptyMsg.hidden = true;
      host.append(emptyMsg);

      filter.addEventListener("input", () => {
        const q = filter.value.trim().toLowerCase();
        let shown = 0;
        for (const entry of items) {
          const match = !q || entry.text.includes(q);
          entry.box.hidden = !match;
          entry.item.hidden = !match;
          if (match) shown += 1;
        }
        emptyMsg.hidden = shown > 0;
      });
    }

    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
  };

  loadSummaries();
  loadCommits();
})();
