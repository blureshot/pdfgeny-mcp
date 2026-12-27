# PDFGeny MCP server

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-blureshot-pdfgeny-mcp-cb1d0b64/badge.svg)](https://www.tensorblock.co/mcp/servers/github-blureshot-pdfgeny-mcp-cb1d0b64)

Generate PDFs from Claude, Cursor, VS Code, OpenCode, Codex or any other MCP client. [PDFGeny](https://pdfgeny.com) turns HTML, a public URL or one of 40 business document templates (invoice, receipt, quote, purchase order, certificate, timesheet, letters and more) filled with JSON data into a finished PDF and returns a download link.

- **Remote endpoint (Streamable HTTP):** `https://pdfgeny.com/mcp`
- **Official MCP Registry:** `com.pdfgeny/pdf-generation`
- **Docs:** https://pdfgeny.com/mcp/
- **Auth:** optional `Authorization: Bearer <PDFGeny API key>`. Without a key the agent can create an account for you (see below).

## Tools

| Tool | What it does | Key needed |
| --- | --- | --- |
| `create_account` | Emails a 6-digit code to the owner's address (new account or new key for an existing one) | No |
| `confirm_account` | Exchanges the code for an API key; new accounts get 100 free credits | No |
| `list_templates` | Document templates with id, name, category and page size | No |
| `get_template` | Fields of one template and an example `data` object | No |
| `render_pdf` | One PDF from `html`, `url` or `template` + `data`; returns a download link valid 7 days (1 credit, failed renders are free) | Yes |
| `render_batch` | Up to 100 documents in one call, all validated before any credit is taken | Yes |
| `get_batch` | Batch progress and the link of every finished document | Yes |
| `get_account` | Account email, credits left, documents this month | Yes |
| `list_credit_packs` | One-time credit packs and prices | No |
| `buy_credits` | Stripe payment link (card or USDC) for a person to pay | Yes |

## Connect

### Remote (recommended)

Claude Code:

```bash
claude mcp add --transport http pdfgeny https://pdfgeny.com/mcp \
  --header "Authorization: Bearer $PDFGENY_API_KEY"
```

Cursor (`~/.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "pdfgeny": {
      "url": "https://pdfgeny.com/mcp",
      "headers": { "Authorization": "Bearer pg_your_key" }
    }
  }
}
```

VS Code (`.vscode/mcp.json`):

```json
{
  "servers": {
    "pdfgeny": { "type": "http", "url": "https://pdfgeny.com/mcp",
                 "headers": { "Authorization": "Bearer ${input:pdfgeny-key}" } }
  },
  "inputs": [{ "id": "pdfgeny-key", "type": "promptString", "description": "PDFGeny API key", "password": true }]
}
```

Claude (claude.ai, Desktop): Settings, Connectors, Add custom connector, URL `https://pdfgeny.com/mcp`.

More clients (OpenCode, Codex, Windsurf): https://pdfgeny.com/mcp/

### Gemini CLI

```bash
gemini extensions install https://github.com/blureshot/pdfgeny-mcp
```

The extension manifest `gemini-extension.json` connects Gemini CLI to the remote endpoint.

### Local stdio (for clients without remote MCP support)

This repository contains a small stdio bridge to the hosted server (built on [mcp-remote](https://github.com/geelen/mcp-remote)):

```json
{
  "mcpServers": {
    "pdfgeny": {
      "command": "npx",
      "args": ["-y", "github:blureshot/pdfgeny-mcp"],
      "env": { "PDFGENY_API_KEY": "pg_your_key" }
    }
  }
}
```

`PDFGENY_API_KEY` is optional. All rendering runs on PDFGeny servers; the bridge only relays MCP messages.

## Example

```text
You:    Make an invoice for Northwind Ltd, 12 hours of design work at $85, due in 14 days.
Agent:  list_templates(search="invoice") → get_template(template="invoice")
Agent:  render_pdf(template="invoice", data={"client": "Northwind Ltd", ...}, filename="invoice-1042.pdf")
        → {"document_url": "https://pdfgeny.com/api/v1/documents/…", "credits_remaining": 99}
```

## No account yet?

Connect without a key and ask for a document. The agent calls `create_account` with your email, asks you for the 6-digit code from the email, calls `confirm_account` and receives an API key with 100 free credits. Save the key in your client config for next time. The same flow works over HTTP: `POST /api/v1/signup` and `POST /api/v1/signup/confirm` ([API docs](https://pdfgeny.com/docs/#agents)).

## Pricing

1 credit makes 1 PDF of any page count. One-time packs from $5 for 2,000 documents down to $0.50 per 1,000, no subscription, credits never expire, failed renders are refunded. Current prices: https://pdfgeny.com/pricing/ or the `list_credit_packs` tool.

## Related

- REST API reference: https://pdfgeny.com/docs/
- OpenAPI 3.1 spec: https://pdfgeny.com/api/v1/openapi.json
- Template catalog: https://pdfgeny.com/templates/

## License

MIT
