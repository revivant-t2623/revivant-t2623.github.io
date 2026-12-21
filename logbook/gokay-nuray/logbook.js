const archive = document.body.classList.contains("archive");
const base = archive ? "../" : "./";
const dates = new Intl.DateTimeFormat("en-GB", {dateStyle: "medium", timeZone: "UTC"});

function add(parent, tag, text) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  parent.append(el);
  return el;
}

function stamp(parent, date) {
  add(parent, "time", dates.format(new Date(date))).dateTime = date;
}

// The site's log format is a dated heading followed by plain bullet points.
function renderEntries(host, markdown) {
  const entries = markdown.split(/^## /m).slice(1);
  if (!archive) document.querySelector("#entryCount").textContent = entries.length + " total";
  for (const entry of archive ? entries : entries.slice(0, 4)) {
    const [heading, ...lines] = entry.trim().split("\n");
    const date = heading.slice(0, 10);
    const title = heading.slice(13);
    const bullets = lines.filter(line => line.startsWith("- ")).map(line => line.slice(2));
    const row = add(host, "article");
    stamp(row, date);
    if (archive) {
      row.id = date;
      add(row, "h2", title);
      const list = add(row, "ul");
      for (const bullet of bullets) add(list, "li", bullet);
    } else {
      add(add(row, "h3"), "a", title).href = "entries/#" + date;
      add(row, "p", bullets[0]);
    }
  }
  if (archive) {
    const focusEntry = () => {
      host.querySelector(".selected")?.classList.remove("selected");
      const entry = document.getElementById(location.hash.slice(1));
      entry?.classList.add("selected");
      entry?.scrollIntoView();
    };
    window.addEventListener("hashchange", focusEntry);
    focusEntry();
  }
}

function renderCommits(host, data) {
  const commits = JSON.parse(data).filter(c => c.repo === "project");
  if (!archive) document.querySelector("#commitCount").textContent = commits.length + " total";
  for (const commit of archive ? commits : commits.slice(0, 3)) {
    const row = add(host, "div");
    add(row, "code", commit.hash);
    add(row, "a", commit.subject).href = commit.url;
    if (archive) stamp(row, commit.date.slice(0, 10));
  }
}

async function load(id, file, render) {
  const host = document.getElementById(id);
  if (!host) return;
  try {
    const response = await fetch(base + file, {cache: "no-cache"});
    if (!response.ok) throw new Error(response.status);
    const text = await response.text();
    host.replaceChildren();
    render(host, text);
  } catch {
    host.textContent = "Could not display " + id + ". ";
    add(host, "a", "Open source file").href = base + file;
  }
}

load("entries", "log.md", renderEntries);
load("commits", "commits.json", renderCommits);
