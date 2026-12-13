#!/usr/bin/env python3
"""Refresh commits.json, the commit list shown on Dilara's logbook.

Run from anywhere, before pushing the site:
    python3 logbook/dilara-erbenzer/update_commits.py

Reads the local clones listed in REPOS (paths relative to this site's repo root)
and keeps only commits by AUTHOR. Only hash, date, subject and repo end up in the file.
"""
import json
import pathlib
import subprocess

AUTHOR = "Dilara Erbenzer"
SITE_ROOT = pathlib.Path(__file__).resolve().parents[2]
REPOS = [
    # (label, local path, web URL used for commit links)
    ("project", SITE_ROOT.parent / "cs491-revivant", "https://github.com/dilaraerbenzer/cs491-revivant"),
    ("website", SITE_ROOT, "https://github.com/revivant-t2623/revivant-t2623.github.io"),
]
OUT = pathlib.Path(__file__).with_name("commits.json")
SEP = "\x1f"

commits = []
for label, path, url in REPOS:
    if not (path / ".git").exists():
        print(f"skipping {label}: no git repo at {path}")
        continue
    out = subprocess.run(
        ["git", "-C", str(path), "log", "--all", f"--author={AUTHOR}",
         f"--format=%H{SEP}%h{SEP}%ad{SEP}%s", "--date=iso-strict"],
        capture_output=True, text=True, check=True,
    ).stdout
    for line in out.splitlines():
        full, short, date, subject = line.split(SEP, 3)
        commits.append({"repo": label, "hash": short, "url": f"{url}/commit/{full}",
                        "date": date, "subject": subject})

commits.sort(key=lambda c: c["date"], reverse=True)
OUT.write_text(json.dumps(commits, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(f"wrote {len(commits)} commits to {OUT.relative_to(SITE_ROOT)}")
