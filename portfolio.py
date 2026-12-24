#!/usr/bin/env python3
"""Keeps the portfolio site and the CV up to date. Needs Python 3.9+ and nothing else.
(Making the CV PDF also needs LaTeX. GitHub has it, so you don't have to install it.)

  python3 portfolio.py add-job      Add a new job. Asks questions.
  python3 portfolio.py end-job      Close a job. Asks which one and when.
  python3 portfolio.py add-win      Add a result to a job, on the site and the CV.
  python3 portfolio.py hide REPO    Keep a GitHub repository off the site.
  python3 portfolio.py update       Do everything: read GitHub, build the site and the CV, then check them.
  python3 portfolio.py preview      Open the site on this computer.
"""
import argparse, datetime, hashlib, html, json, re, shutil, subprocess, sys, tempfile, urllib.error, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA, PUBLIC, TEMPLATES = ROOT / "data", ROOT / "public", ROOT / "templates"
CV = PUBLIC / "Jawad_Hassan_CV.pdf"
REGIONS = ("usa", "asia", "gcc", "africa", "mexico", "brazil")
BANNED = ("leverage", "delve", "spearhead", "synergy", "fast-paced", "passionate", "results-driven", "proven track record", "seamless", "robust", "tapestry", "testament", "furthermore", "moreover")
PHONE = re.compile(r"\+?\d[\d ()-]{8,}\d")
E = lambda text: html.escape(str(text), quote=True)


def read(name):
    return json.loads((DATA / f"{name}.json").read_text("utf-8"))


def write(name, value):
    (DATA / f"{name}.json").write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", "utf-8")


# ---------- GitHub ----------
def fetch_repos():
    """Public repositories only. If GitHub can't be reached, the last saved list is used."""
    site = read("site")
    try:
        req = urllib.request.Request(f"https://api.github.com/users/{site['github']}/repos?per_page=100&sort=pushed", headers={"User-Agent": "portfolio", "Accept": "application/vnd.github+json"})
        with urllib.request.urlopen(req, timeout=20) as r:
            live = json.load(r)
        keep = ("name", "description", "html_url", "pushed_at", "fork", "archived")
        if live:
            write("repos", [{k: x[k] for k in keep} for x in live if not x.get("private")])
            print(f"GitHub: {len(live)} public repositories")
    except (OSError, ValueError) as err:
        print(f"GitHub not reached ({err}). Using the saved list.")


# ---------- Site ----------
def job_html(j):
    when = ", ".join(x for x in (j.get("dates"), j.get("place")) if x)
    points = "".join(f"<li>{E(p)}</li>" for p in j.get("points", []))
    return (f'<li class="job" data-region="{E(j["region"])}"><p class="when">{E(when)}</p><h3>{E(j["company"])}</h3><p class="role">{E(j["role"])}</p>'
            + (f'<p class="lead">{E(j["headline"])}</p>' if j.get("headline") else "") + (f"<ul>{points}</ul>" if points else "") + "</li>")


def repo_html(r, site):
    own = site["rename"].get(r["name"], {})
    name = re.sub(r"[-_]+", " ", r["name"])
    title, text = own.get("title") or name[:1].upper() + name[1:], own.get("text") or r.get("description")
    pushed = datetime.datetime.fromisoformat(r["pushed_at"].replace("Z", "+00:00"))
    return (f"<li><h3>{E(title)}</h3>" + (f"<p>{E(text)}</p>" if text else "") + f'<p class="uses">Updated {pushed:%B %Y}</p>'
            f'<a class="more" href="{E(r["html_url"])}" aria-label="View on GitHub: {E(title)}">View on GitHub</a></li>')


def build():
    site, jobs, repos = read("site"), read("experience"), read("repos")
    shown = [r for r in repos if not r["fork"] and not r["archived"] and r["name"] != site["featured"] and r["name"] not in site["hide"]][:6]
    now, github = jobs[0], f"https://github.com/{site['github']}"
    ld = {"@context": "https://schema.org", "@type": "Person", "name": site["name"], "jobTitle": now["role"], "worksFor": {"@type": "Organization", "name": now["company"]},
          "url": site["url"], "email": "mailto:" + site["email"], "address": {"@type": "PostalAddress", "addressLocality": "Islamabad", "addressCountry": "PK"},
          "alumniOf": {"@type": "CollegeOrUniversity", "name": "University of Gujrat"}, "knowsAbout": site["knows"], "sameAs": [site["linkedin"], github]}
    config = {k: site[k] for k in ("github", "featured", "hide", "rename")}
    version = hashlib.sha256(b"".join((PUBLIC / f).read_bytes() for f in ("style.css", "map.js", "repos.js"))).hexdigest()[:8]
    values = {"title": E(site["title"]), "description": E(site["description"]), "url": E(site["url"]), "icon": site["icon"], "github": github, "linkedin": E(site["linkedin"]),
              "email": E(site["email"]), "year": datetime.date.today().year, "jobs": "\n".join(map(job_html, jobs)), "repos": "".join(repo_html(r, site) for r in shown),
              "jsonld": json.dumps(ld, ensure_ascii=False).replace("<", "\\u003c"), "repo_config": E(json.dumps(config, ensure_ascii=False)), "version": version}
    page = re.sub(r"\{\{(\w+)\}\}", lambda m: str(values[m[1]]), (TEMPLATES / "page.html").read_text("utf-8"))
    (PUBLIC / "index.html").write_text(page, "utf-8")
    (PUBLIC / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {site['url']}sitemap.xml\n", "utf-8")
    (PUBLIC / "sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{E(site["url"])}</loc></url></urlset>\n', "utf-8")
    print(f"Site: {len(jobs)} experience entries, {len(shown)} listed repositories")


# ---------- CV ----------
def tex(text):
    text = str(text).replace("\\", "").replace("’", "'").replace("–", "--")
    text = re.sub(r"(?<=\d)-(?=\d)", "--", text)
    return re.sub(r"([%$&#_{}])", r"\\\1", text).replace("~", r"\textasciitilde{}").replace("^", r"\textasciicircum{}")


def cv_source(site, jobs):
    blocks = []
    for c in jobs:
        items = "\n".join(f"  \\item {tex(p)}" for p in c["points"])
        dates = tex(c["dates"].replace(" to ", " – "))
        blocks.append(f"\\jobheader{{{tex(c['role'])}}}{{{tex(c['company'])}}}{{{dates}}}{{{tex(c['place'])}}}\n\\begin{{itemize}}\n{items}\n\\end{{itemize}}")
    skills = r" $\cdot$ ".join(f"\\textbf{{{tex(k)}:}} {tex(v)}" for k, v in site["cv"]["skills"].items())
    values = {"summary": tex(site["cv"]["summary"]), "skills": skills, "jobs": "\n\n\\rolesep\n\n".join(blocks)}
    return re.sub(r"\{\{(\w+)\}\}", lambda m: values[m[1]], (TEMPLATES / "cv.tex").read_text("utf-8"))


def make_cv():
    """Same jobs as the site, in the approved layout, always one page.
    If it runs over, points are left off older jobs, last ones first. They stay in data/experience.json."""
    if not shutil.which("pdflatex"):
        print("CV: skipped, LaTeX is not on this computer. GitHub makes it after you push.")
        return
    site = read("site")
    jobs = [{**j["cv"], "points": list(j["cv"]["points"])} for j in read("experience") if j.get("cv")]
    full = hashlib.sha256(cv_source(site, jobs).encode()).hexdigest()
    stamp = DATA / "cv.sha256"
    if CV.exists() and stamp.exists() and stamp.read_text().strip() == full:
        print("CV: no change")
        return
    with tempfile.TemporaryDirectory() as tmp:
        while True:
            (Path(tmp) / "cv.tex").write_text(cv_source(site, jobs), "utf-8")
            run = subprocess.run(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", "cv.tex"], cwd=tmp, capture_output=True, text=True, errors="replace")
            pages = re.search(r"\((\d+) pages?,", run.stdout)
            if run.returncode or not pages:
                sys.exit("CV: LaTeX could not build it.\n" + run.stdout[-800:])
            if pages[1] == "1":
                break
            older = [j for j in jobs[1:] if len(j["points"]) > 1]
            if not older:
                print("Note:    the CV does not fit on one page, so the old one was kept. Shorten its points in data/experience.json.")
                return
            longest = max(older, key=lambda j: len(j["points"]))
            print(f"Note:    left off the CV to keep one page ({longest['company']}): {longest['points'].pop()}")
        shutil.copy(Path(tmp) / "cv.pdf", CV)
        stamp.write_text(full + "\n")
    print("CV: updated, one page")


# ---------- Checks ----------
def check(links=True):
    """Stops a bad version going live. Problems block it. Notes don't."""
    problems, notes, site, jobs = [], [], read("site"), read("experience")
    for j in jobs:
        for key in ("region", "company", "role", "place"):
            if not j.get(key):
                problems.append(f'{j.get("company", "A job")}: "{key}" is empty')
        if j.get("region") not in REGIONS:
            problems.append(f'{j.get("company")}: region must be one of {", ".join(REGIONS)}')
        if "present" in j.get("dates", "").lower() and "present" not in j.get("cv", {}).get("dates", "present").lower():
            problems.append(f'{j["company"]}: the site says present but the CV does not')
    current = [j["company"] for j in jobs if "present" in j.get("dates", "").lower()]
    if len(current) > 1:
        notes.append(f"{len(current)} jobs are marked present: {', '.join(current)}. Use end-job if one has finished.")
    page = (PUBLIC / "index.html").read_text("utf-8")
    words = re.sub(r"<(script|style)\b.*?</\1>|<[^>]+>", " ", page, flags=re.S)
    if PHONE.search(words) or PHONE.search(json.dumps([jobs, site["cv"]])):
        problems.append("A phone number is on the public site or CV")
    if "{{" in page:
        problems.append("The page has an unfilled placeholder")
    for w in BANNED:
        if re.search(rf"\b{w}", words + json.dumps(jobs), re.I):
            notes.append(f'"{w}" is on your list of words to avoid')
    for src in re.findall(r'(?:src|href)="(?!https?:|mailto:|data:|#)([^"?]+)', page):
        if not (PUBLIC / src).exists():
            problems.append(f"Missing file: {src}")
    for anchor in re.findall(r'href="#([^"]+)"', page):
        if f'id="{anchor}"' not in page:
            problems.append(f"Link goes nowhere: #{anchor}")
    if links:
        for url in sorted(set(re.findall(r'<a [^>]*href="(https?://[^"]+)"', page))):
            url = html.unescape(url)
            try:
                urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=20).close()
            except urllib.error.HTTPError as err:
                (problems if err.code in (404, 410) else notes).append(f"{url} answered {err.code}" + ("" if err.code in (404, 410) else ", check it by hand"))
            except OSError as err:
                notes.append(f"{url} could not be checked ({err})")
    for n in notes:
        print("Note:   ", n)
    for p in problems:
        print("Problem:", p)
    if problems:
        sys.exit(1)
    print("Checks passed")


# ---------- Editing ----------
def ask(question, default="", choices=None, needed=True):
    while True:
        hint = f" ({', '.join(choices)})" if choices else ""
        answer = input(f"{question}{hint}{f' [{default}]' if default else ''}: ").strip() or default
        if choices and answer.lower() not in choices:
            print("Please use one of the options.")
        elif answer or not needed:
            return answer.lower() if choices else answer


def pick(jobs):
    for i, j in enumerate(jobs, 1):
        print(f"  {i}. {j['company']}, {j['role']} ({j.get('dates') or 'no dates'})")
    while True:
        n = ask("Which number?", "1")
        if n.isdigit() and 1 <= int(n) <= len(jobs):
            return jobs[int(n) - 1]


def add_job():
    jobs = read("experience")
    company, role = ask("Company"), ask("Your role")
    start, place = ask("Start month, such as Mar 2027"), ask("Place, such as Dubai, UAE")
    region = ask("Map region", "asia", REGIONS)
    headline = ask("One sentence: what do you change or make better there?")
    points = []
    print("Now what you do there, one line each. Press Enter on an empty line to finish.")
    while (line := ask(f"  {len(points) + 1}", needed=not points)):
        points.append(line)
    jobs.insert(0, {"region": region, "company": company, "role": role, "dates": f"{start} to present", "place": place, "headline": headline, "points": points,
                    "cv": {"role": role, "company": company, "dates": f"{start} to Present", "place": place, "points": points[:2]}})
    write("experience", jobs)
    print(f"Added {company}. If an older job has finished, run end-job.")


def end_job():
    jobs = read("experience")
    job, end = pick(jobs), None
    if "present" not in job.get("dates", "").lower():
        sys.exit("That job already has an end date.")
    end = ask("End month, such as Feb 2027")
    for part in (job, job.get("cv", {})):
        if part.get("dates"):
            part["dates"] = re.sub("present", end, part["dates"], flags=re.I)
    write("experience", jobs)
    print(f"{job['company']}: {job['dates']}")


def add_win():
    jobs = read("experience")
    job = pick(jobs)
    print("Say what was wrong, what you did and what changed. Nothing confidential.")
    win = ask("For the site")
    job.setdefault("points", []).insert(0, win)
    short = ask("For the CV (Enter to use the same words, - to skip)", win)
    if short != "-" and job.get("cv"):
        job["cv"]["points"].insert(0, short)
    write("experience", jobs)
    print(f"Added to {job['company']}.")


def hide(name):
    site = read("site")
    if name not in site["hide"]:
        site["hide"].append(name)
        write("site", site)
    print(f"{name} will not be shown.")


def preview():
    import functools, http.server, threading, webbrowser
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(PUBLIC))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 8000), handler)
    threading.Timer(0.5, webbrowser.open, ["http://127.0.0.1:8000"]).start()
    print("Open http://127.0.0.1:8000 and press Ctrl+C to stop")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("command", choices=["add-job", "end-job", "add-win", "hide", "update", "preview"])
    p.add_argument("name", nargs="?", help="repository name, for hide")
    p.add_argument("--no-links", action="store_true", help="skip checking outside links")
    a = p.parse_args()
    if a.command == "preview":
        return preview()
    if a.command == "hide":
        if not a.name:
            p.error("say which repository to hide")
        hide(a.name)
    elif a.command != "update":
        {"add-job": add_job, "end-job": end_job, "add-win": add_win}[a.command]()
    fetch_repos()
    build()
    make_cv()
    check(links=a.command == "update" and not a.no_links)


if __name__ == "__main__":
    try:
        main()
    except (KeyboardInterrupt, EOFError):
        sys.exit("\nStopped.")
