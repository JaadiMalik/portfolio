# Jawad Hassan portfolio

The site is in `public/`. Everything you edit is in `data/`.

## What happens by itself
| When | What |
|---|---|
| Someone opens the site | It reads GitHub and shows new public repositories |
| You change a file here | GitHub rebuilds the site and the CV, checks them, and Netlify puts them live |
| Every Monday | The same rebuild, plus a check for broken links |

If a check finds a problem, the rebuild stops and GitHub emails you.

## Commands
```
python3 portfolio.py add-win      a new result for a job
python3 portfolio.py add-job      a new job
python3 portfolio.py end-job      close a job
python3 portfolio.py hide REPO    keep a repository off the site
python3 portfolio.py preview      look at it on your computer
git add -A && git commit -m "Update" && git push
```
No terminal? Open `data/experience.json` on github.com, click the pencil, edit and commit.

`points` is what the site shows. `cv` is what the CV shows. `region` moves the map: usa, asia, gcc, africa, mexico or brazil.

## Netlify
Linked to the `main` branch. A live deploy uses 15 credits, so Netlify only deploys when something in `public/` has changed.
This repository has to stay public: on the free plan Netlify blocks automatic updates from a private one. Don't put anything private here.
