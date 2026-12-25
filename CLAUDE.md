# CLAUDE.md: justarobot.online

Static developer site on GitHub Pages. A push to `main` is the deploy (from DarkStation: `ds-push justarobot.online` on the R1).
Open items and history: NEXT.md.

## Post-deploy check (after every push)

Wait about a minute for Pages to build, then run this. Every line must say 200:

```bash
for p in / /de/ /sitemap.xml /llms.txt; do
  printf '%s %s\n' "$(curl -s -o /dev/null -w '%{http_code}' "https://justarobot.online$p?cb=$RANDOM")" "$p"
done
```

The query string gets past the Pages cache. If anything is not 200, the deploy is not done: fix it, or report it to Bill.
Also check that `/sitemap.xml` still lists every page (`curl -s https://justarobot.online/sitemap.xml | grep -c '<loc>'`;
13 on 25 Dec 2026). Add new pages to `sitemap.xml` and `llms.txt` in the same commit as the page.
