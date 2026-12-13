// Fills every <ul class="commits" data-repo="project|website"> from commits.json.
// data-limit="3" shows only the newest few. data-src points at commits.json from a subpage.
(async () => {
  const lists = [...document.querySelectorAll(".commits[data-repo]")];
  if (!lists.length) return;
  const src = lists[0].dataset.src || "commits.json";
  let commits = [];
  try {
    commits = await fetch(src, { cache: "no-cache" }).then(r => r.json());
  } catch (e) {
    lists.forEach(ul => { ul.innerHTML = "<li>Could not load commits.json.</li>"; });
    return;
  }
  lists.forEach(ul => {
    ul.replaceChildren();
    const mine = commits.filter(c => c.repo === ul.dataset.repo);
    const limit = +ul.dataset.limit || mine.length;
    mine.slice(0, limit).forEach(c => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = c.url; a.textContent = c.subject;
      const meta = document.createElement("div");
      meta.innerHTML = '<span class="when"></span> &middot; <code></code>';
      meta.querySelector(".when").textContent =
        new Date(c.date).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
      meta.querySelector("code").textContent = c.hash;
      li.append(a, meta);
      ul.append(li);
    });
    if (!mine.length) ul.innerHTML = "<li>No commits yet.</li>";
    document.querySelectorAll('[data-count="' + ul.dataset.repo + '"]').forEach(n => { n.textContent = mine.length; });
  });
})();
