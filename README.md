# Sprites for VS Code: the AI ads agent in Copilot

Run your Google, Meta, LinkedIn, TikTok, Reddit and Microsoft ads from GitHub Copilot agent mode. This extension
adds the **Sprites Ads MCP server** to VS Code. [Sprites](https://www.sprites.ai) is the AI ads agent: it makes your
ads (video included) and runs them, and every change waits for your approval. Over 10,000 users and 1000+ marketing
teams run their ads with Sprites.

[![Install in VS Code](https://img.shields.io/badge/VS_Code-Install_Sprites_MCP-0098FF?logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=sprites&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.sprites.ai%2Fmcp%22%7D)
[![Install in VS Code Insiders](https://img.shields.io/badge/VS_Code_Insiders-Install_Sprites_MCP-24bfa5?logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=sprites&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.sprites.ai%2Fmcp%22%7D&quality=insiders)

**Server URL:** `https://mcp.sprites.ai/mcp` · Streamable HTTP · OAuth sign-in · no API key

## Install

- **This extension** (VS Code 1.101+): [install from the Marketplace](https://marketplace.visualstudio.com/items?itemName=sprites-ai.sprites)
  (`code --install-extension sprites-ai.sprites`) and Sprites appears in the MCP servers list and in Copilot agent
  mode's tools. Start it, sign in to Sprites when VS Code asks, and ask away.
- **Install link, no extension:** open `vscode:mcp/install?%7B%22name%22%3A%22sprites%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.sprites.ai%2Fmcp%22%7D`
  (Insiders: `vscode-insiders:mcp/install?%7B%22name%22%3A%22sprites%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.sprites.ai%2Fmcp%22%7D`), or use the buttons above.
- **By hand:** Command Palette → **MCP: Add Server...** → HTTP → `https://mcp.sprites.ai/mcp`, or add to
  `.vscode/mcp.json`:

```json
{ "servers": { "sprites": { "type": "http", "url": "https://mcp.sprites.ai/mcp" } } }
```

The command **Sprites: Add MCP server** writes the same entry through VS Code's install flow.

## What you can ask

- "How did my Google and Meta ads do last week?"
- "Find the wasted spend in my Google Ads and fix it"
- "Launch a LinkedIn campaign for our new feature to marketing leaders"
- "Make three video ad concepts for our spring sale"
- "What are my competitors running right now?"
- "Write a blog post for our site targeting 'ai ad generator'"
- "Every Monday, send me a performance brief"

Sprites reads your accounts itself and proposes each change as an approval card. Nothing is changed until you
approve it.

## Tools

`analyze`, `optimize`, `research`, `create_creative`, `launch`, `change`, `write_seo_blog_post`,
`create_seo_page`, `create_aeo_content`, `schedule_task`, `account_status`, `choose_business`, `run_task`, plus
LinkedIn Ads tools (`linkedin_ads`, `linkedin_ads_campaign`, `linkedin_abm_campaign`, `linkedin_ads_report`,
`linkedin_forecast`).

## Pricing

Plans start at $29/month with all ad platforms, SEO, AEO and the MCP included, and a 7-day trial for $1:
[sprites.ai/pricing](https://www.sprites.ai/pricing).

## More

- Docs: [sprites.ai/mcp](https://www.sprites.ai/mcp)
- The same server in Claude, ChatGPT, Cursor, Codex and Gemini: [sprites-ai/ads-mcp-servers](https://github.com/sprites-ai/ads-mcp-servers)
- Python, LangChain and LlamaIndex: [sprites-ai/sprites-mcp-python](https://github.com/sprites-ai/sprites-mcp-python)

MIT licensed.
