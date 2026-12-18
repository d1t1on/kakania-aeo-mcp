# Kakania AEO — AI Search Readiness Auditor & Remote MCP Server

[![AI Ready](https://kakania.org/badge/kakania.org.svg)](https://kakania.org/report/kakania.org)
[![Add to Claude](https://img.shields.io/badge/Add_to-Claude-D97757?logo=claude&logoColor=white)](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Kakania%20AEO&connectorUrl=https%3A%2F%2Fkakania.org%2Fmcp)

**Kakania AEO** ([kakania.org](https://kakania.org)) is an edge-native **AI Search Readiness (AEO/GEO)** auditor, `/llms.txt` & JSON-LD generator, and **Streamable HTTP Remote MCP Server** built on Cloudflare Workers + D1.

Audit what **ChatGPT, Perplexity, Claude, and Gemini** actually see on any public website in ~3 seconds — straight from the browser, CLI, or inside **Claude Code / Cursor / Windsurf**.

## Remote MCP Endpoint (Free, Zero Install)

**Endpoint:** `https://kakania.org/mcp` (Streamable HTTP JSON-RPC 2.0)

### Claude Code (1-Line Install)
```bash
claude mcp add kakania-aeo --transport http https://kakania.org/mcp
```

### Cursor / Windsurf (`mcp.json`)
```json
{
  "mcpServers": {
    "kakania-aeo": {
      "url": "https://kakania.org/mcp"
    }
  }
}
```
*(Optional: add `"headers": { "Authorization": "Bearer kaeo_live_YOUR_PRO_KEY" }` for Pro multi-page sitemap pack generation and competitor benchmarking.)*

## Available MCP Tools

| Tool | Tier | What it does |
| --- | --- | --- |
| `audit_url` | **Free** | 25-point AEO audit across 10 AI crawlers (`OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `GPTBot`, etc.), `/llms.txt` spec compliance, JS-only SPA shell detection, JSON-LD schema check, and starter `/llms.txt` generation. |
| `preview_ai_markdown` | **Free** | Fetches any public URL without JS execution and returns the exact clean Markdown text + token estimate that lightweight AI fetchers extract. |
| `generate_llms_pack` | **Pro** | Crawls up to 12 sitemap pages and produces production-ready `/llms.txt`, `/llms-full.txt`, `robots.txt` AI patch, and Schema.org JSON-LD bundle. |
| `compare_competitors` | **Pro** | Benchmarks your site side-by-side against up to 3 competitors. |

## Zero-Dependency CLI Usage

```bash
node bin/kakania-aeo.mjs https://stripe.com
```

## Embeddable Live Score Badge

After auditing any domain on [kakania.org](https://kakania.org), embed its live AI-Ready score badge in any README:

```markdown
[![AI Ready](https://kakania.org/badge/YOURDOMAIN.com.svg)](https://kakania.org/report/YOURDOMAIN.com)
```

## Links & Support

- Live Web Auditor: https://kakania.org
- Docs & API Reference: https://kakania.org/docs
- Pricing (Free / $9 mo / $29 Founding Lifetime): https://kakania.org/pricing
- Support: support@kakania.org
- License: MIT
