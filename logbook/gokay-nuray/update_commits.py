"""Refresh commits.json from the neighboring cs491-revivant clone's main branch."""
import json
import pathlib
import subprocess

HERE = pathlib.Path(__file__).resolve().parent
PROJECT = HERE.parents[2] / "cs491-revivant"
URL = "https://github.com/revivant-t2623/cs491-revivant"
SEP = "\x1f"

history = subprocess.check_output(
    ["git", "-C", str(PROJECT), "log", "main", "--author=Gökay Nuray",
     f"--format=%H{SEP}%h{SEP}%aI{SEP}%s"],
    encoding="utf-8",
)
commits = []
for line in history.splitlines():
    full, short, date, subject = line.split(SEP, 3)
    commits.append({"repo": "project", "hash": short, "url": f"{URL}/commit/{full}",
                    "date": date, "subject": subject})

(HERE / "commits.json").write_text(
    json.dumps(commits, ensure_ascii=False, indent=1) + "\n", encoding="utf-8"
)
print(f"Wrote {len(commits)} project commits")
