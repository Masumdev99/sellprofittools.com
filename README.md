# Sell Profit Tools (sellprofittools.com)

Free profit calculators for online sellers. Brand name: **Sell Profit Tools**.

## How this repository is used

- `main` holds the live site source. Muse pushes the current site here and deploys from it.
- Claude prepares upgrades on `claude/...` branches as pull requests: new tools, SEO fixes and a task list.
- Muse takes a pull request, applies it to the site, deploys, and reports in Notion
  (Founder HQ > TOOLS WEBSITES > sellprofittools.com).

Never commit secrets: no `.env`, API keys, passwords or AdSense/GA account logins.
