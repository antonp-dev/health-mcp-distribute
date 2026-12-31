# Health connectors and skills

Setup page: https://antonp-dev.github.io/health-mcp-distribute/

Connects Claude or Muse to a Nutrition and a Garmin MCP server, and adds two skills:
a dietitian and a training coach. The servers need an account, and
signing up needs a registration token from the person who runs them.

- `index.html`: setup steps for people
- `llms.txt`: the same steps for AI agents
- `skills/<name>/SKILL.md`: the skills. After an edit, run `node build.mjs` to rebuild the ZIPs.

This repo is public. Never commit personal or health data; each user's profile stays in
their own app.
