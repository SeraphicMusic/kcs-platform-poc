# TODO — Pre-flight checklist för git-first KCS

> **Status 2026-05-08:** Confluence-gate Steg A pågår. §1.1 + §1.2 klara. Pausat på §1.3 (token i env) inför ny session.
>
> **Plan-fil:** `C:\Users\Kalle.Windefalk\.claude\plans\vad-kommer-att-beh-vas-mutable-book.md`
> **Review:** `c:\dev\kcs-platform\AGENT-TEAM-REVIEW-2026-05-08.md`

---

## Status — vad som är klart

- [x] §1.1 — Atlassian-tenant bekräftad: `https://crayon-uat-sandbox.atlassian.net/wiki`
- [x] §1.1 — Admin-rättigheter verifierade i UI
- [x] §1.2 — KCS-POC-space skapat: key = **`KCSPOC`** (utan bindestreck — Atlassian tillåter inte `-` i space keys)
- [x] `.gitignore` uppdaterad med `.env*`-pattern (skyddar mot oavsiktlig token-commit)
- [x] AGENT-TEAM-REVIEW-2026-05-08.md skriven i repo-roten

## Status — vad som NOT är klart

- [ ] §1.2 — Permissions på KCSPOC-spacet (Anonymous OFF, "Anyone" no-edit, Confluence-users View only). **Kontrollera i Atlassian UI:** Space settings → Permissions.
- [ ] §1.3 — Token tillgänglig för Git Bash (= Bash-tool). Se "Nästa steg" nedan.
- [ ] §1.4 — REST API v2 + version.number-fält verifierat (jag gör när token finns)
- [ ] §1.5 — Rate-limit-strategi specificerad
- [ ] §1.6 — Confluence-renderable subset designad
- [ ] §1.7 — Page-tree + labels + CQL-strategi designad

---

## Nästa steg — när du resumat ny session

### 1. Sätt tokenen så Git Bash ser den

Bash-tool i Claude Code kör Git Bash, separat env från PowerShell. Variabeln måste vara satt på Windows user-level **innan** Claude Code startas.

**PowerShell (välj en):**

```powershell
# Alternativ A: persistent via .NET API
[Environment]::SetEnvironmentVariable("CONFLUENCE_API_TOKEN", "<din-token>", "User")

# Alternativ B: persistent via setx
setx CONFLUENCE_API_TOKEN "<din-token>"
```

**Öppna sedan en NY terminal** (env-vars synkas vid ny shell-start).

### 2. Starta Claude Code i nya terminalen

```powershell
cd c:\dev\kcs-platform
claude --resume
```

Välj sessionen som rör KCS / git-first (sessionerna är listade efter senaste meddelande).

### 3. Säg åt mig: "kör verifieringen"

Då gör jag i ordning:
1. `env | grep CONFLUENCE_API_TOKEN` (verifierar att variabeln är synlig — visar inte värdet)
2. `curl -u "kalle@seraphicmusic.com:$CONFLUENCE_API_TOKEN" https://crayon-uat-sandbox.atlassian.net/wiki/rest/api/space/KCSPOC` → ska returnera 200 + space-metadata
3. `GET /wiki/rest/api/space/KCSPOC/permission` → bekräftar att bara du har write/admin
4. `GET /wiki/api/v2/pages` → bekräftar REST API v2 fungerar
5. Skapa en dummy-page med code-block + callout + table → hämta i storage-format → bekräftar `<ac:structured-macro>`-rendering (input till §1.6 design)
6. Radera dummy-pagen efter verifiering

### 4. Sedan går vi vidare till §1.6 + §1.7 (design-arbete) tillsammans

---

## Andra tasks för dig (kan göras parallellt med §1.6/§1.7)

- [ ] Sätt **kalender-reminder för 90-dagars token-rotation** — Atlassian-tokens expirar inte automatiskt
- [ ] Tänk över review §8-frågorna (men ej besvara än — de tas före git-first Fas 0a, inte under prerequisites):
  1. 10-sek-capture-pathen för en frontline support-engineer
  2. Reviewer-budget i steady state vid 50 PR/dag
  3. En audience eller tre (zendesk/atlassian/crayon-support)?

---

## Cleanup

- [ ] Radera `.env.local` (placeholder-stub jag skapade tidigare) om den fortfarande finns. `Remove-Item c:\dev\kcs-platform\.env.local`. Inte säkerhetsrisk (gitignored, bara placeholder) men onödig.
