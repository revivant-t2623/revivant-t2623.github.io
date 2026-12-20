// Berke's logbook pages. Reads the same log.md as ../logbook.js.
// Overview: fills the entry count and the most recent entries.
// Entries page: splits each entry title into a date stamp and a title, builds the timeline
// on the left and filters entries by the text typed in the search box.
(function () {
  const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

  // "2026-12-20" -> "20 DEC"
  function shortDate(iso) {
    const [, month, day] = iso.split("-");
    return `${Number(day)} ${MONTHS[Number(month) - 1]}`;
  }

  // Markdown link and code marks removed, for one-line summaries.
  function plainText(line) {
    return line.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[`*_]/g, "");
  }

  // "## 2026-12-20 - Title" blocks -> { date, title, summary }
  function parseEntries(text) {
    return text.split(/^## /m).slice(1).map((block) => {
      const [heading, ...lines] = block.split("\n");
      const match = heading.match(/^(\d{4}-\d{2}-\d{2})\s*-\s*(.*)$/);
      const firstPoint = lines.find((line) => line.trim().startsWith("- "));
      return {
        date: match ? match[1] : "",
        title: (match ? match[2] : heading).trim(),
        // A point that only introduces a sub-list ("…my sections:") ends with a full stop instead.
        summary: firstPoint ? plainText(firstPoint.trim().slice(2)).replace(/:$/, ".") : "",
      };
    });
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // Overview page
  const recent = document.getElementById("recent-entries");
  if (recent) {
    fetch("log.md", { cache: "no-cache" })
      .then((response) => (response.ok ? response.text() : Promise.reject(response.status)))
      .then((text) => {
        const entries = parseEntries(text);
        document.querySelectorAll("[data-entry-count]").forEach((node) => {
          node.textContent = String(entries.length).padStart(2, "0");
        });
        recent.replaceChildren();
        entries.slice(0, 7).forEach((entry) => {
          const item = element("li");
          const time = element("time", "", entry.date ? shortDate(entry.date) : "");
          if (entry.date) time.dateTime = entry.date;
          const text = element("div");
          const link = element("a", "", entry.title);
          link.href = entry.date ? `entries/#${entry.date}` : "entries/";
          text.append(link, element("p", "", entry.summary));
          item.append(time, text);
          recent.append(item);
        });
      })
      .catch(() => {
        recent.replaceChildren(element("li", "muted", "Could not load the entries."));
      });
  }

  // Entries page: called by ../logbook.js once the boxes are drawn.
  window.onLogRendered = function (host) {
    const boxes = [...host.querySelectorAll(".ms-box")];
    const index = document.getElementById("entry-index");
    const filter = document.getElementById("entry-filter");
    const items = [];

    boxes.forEach((box) => {
      if (!box.id) box.id = "about"; // the intro above the first dated entry
      const bar = box.querySelector(".bar");
      const match = bar.textContent.match(/^(\d{4}-\d{2}-\d{2})\s*-\s*(.*)$/);
      if (match) {
        const stamp = element("time", "stamp", shortDate(match[1]));
        stamp.dateTime = match[1];
        bar.replaceChildren(stamp, element("span", "", match[2]));
      }
      if (index) {
        const item = element("li");
        const link = element("a", "", match ? match[2] : bar.textContent);
        link.href = `#${box.id}`;
        if (match) item.append(element("span", "stamp", shortDate(match[1])));
        item.append(link);
        index.append(item);
        items.push(item);
      }
      box.classList.add("corners");
    });

    if (filter) {
      filter.addEventListener("input", () => {
        const query = filter.value.trim().toLowerCase();
        boxes.forEach((box, i) => {
          const show = !query || box.textContent.toLowerCase().includes(query);
          box.hidden = !show;
          if (items[i]) items[i].hidden = !show;
        });
      });
    }

    // Opening entries/#2026-12-06 scrolls to that entry once it exists.
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  };
})();
