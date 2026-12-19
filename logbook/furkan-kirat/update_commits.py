#!/usr/bin/env python3
"""Refresh the logbook commit archive from the website and project clones.

Run from anywhere before pushing the site:
    python3 logbook/furkan-kirat/update_commits.py
"""
import json
import pathlib
import subprocess

SITE_ROOT = pathlib.Path(__file__).resolve().parents[2]
AUTHOR_NAMES = {"furkan kırat", "furkan kirat", "furkankirat"}
REPOS = (
    ("project", SITE_ROOT.parent / "cs491-revivant", "https://github.com/revivant-t2623/cs491-revivant"),
    ("website", SITE_ROOT, "https://github.com/revivant-t2623/revivant-t2623.github.io"),
)
SEP = "\x1f"


def read_commits(label, path, url):
    if not (path / ".git").exists():
        print(f"Skipping {label}: no git repo found at {path}")
        return
    # Include main and published branches, excluding abandoned local revisions.
    log = subprocess.check_output(
        ["git", "-C", str(path), "log", "main", "--remotes=origin",
         f"--format=%H{SEP}%h{SEP}%aI{SEP}%an{SEP}%s"],
        encoding="utf-8",
    )
    for row in log.splitlines():
        full, short, date, author, subject = row.split(SEP, 4)
        if author.casefold() in AUTHOR_NAMES:
            yield {
                "repo": label,
                "hash": short,
                "date": date,
                "subject": subject,
                "url": f"{url}/commit/{full}",
            }


def main():
    commits = [commit for repo in REPOS for commit in read_commits(*repo)]
    commits.sort(key=lambda c: c["date"], reverse=True)
    out = pathlib.Path(__file__).with_name("commits.json")
    out.write_text(json.dumps(commits, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {len(commits)} commits to {out}")


if __name__ == "__main__":
    main()
