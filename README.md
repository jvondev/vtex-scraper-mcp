# vtex-scraper-mcp

MCP server for extracting VTEX retail catalogs, multi-seller offers, and SKU availability via Apify.

- Actor page & pricing: [jvon/vtex-scraper](https://apify.com/jvon/vtex-scraper)
- Transport: Apify Standby HTTP with async run fallback

## Prerequisites

- Node.js 18+
- `APIFY_TOKEN` from [Apify](https://apify.com?fpr=jvon) (Console -> Settings -> Integrations)

## Installation (Claude Desktop, Cursor, Claude Code)

```json
{
  "mcpServers": {
    "vtex-scraper-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "vtex-scraper-mcp"
      ],
      "env": {
        "APIFY_TOKEN": "<YOUR_APIFY_TOKEN>"
      }
    }
  }
}
```

## Remote HTTP MCP Endpoint

Clients supporting remote Streamable HTTP MCP servers can connect directly without local Node execution:

- URL: `https://jvon--vtex-scraper.apify.actor/mcp`
- Header: `Authorization: Bearer <YOUR_APIFY_TOKEN>`

## Tools

### `scrape_vtex_catalog`

Extract enterprise VTEX omnichannel catalogs, multi-seller offers, and SKU inventory.

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :---: | :--- | :--- |
| `storeUrl` | `string` | Yes | - | Storefront URL or domain |
| `maxProducts` | `integer` | No | `25` | Maximum products to return |

## Multi-Platform Storefront Hub

If you need all 9 storefront catalog extractors in a single server, see [`ecom-mcp`](https://www.npmjs.com/package/ecom-mcp).

## License

MIT
