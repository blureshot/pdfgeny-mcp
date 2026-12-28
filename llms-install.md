# Installing the PDFGeny MCP server in Cline

PDFGeny is a hosted remote MCP server. Nothing needs to be built or installed locally.

- Endpoint (Streamable HTTP): `https://pdfgeny.com/mcp`
- Auth: an API key in the `Authorization` header is needed to render PDFs. Without a key, `list_templates`, `get_template`, `list_credit_packs`, `create_account` and `confirm_account` work, so Cline can get a key for you: it sends a 6-digit code to your email and new accounts get 100 free credits.

## Steps

1. Open the Cline MCP settings file (`cline_mcp_settings.json`): MCP Servers, Installed, Configure MCP Servers.
2. Add this entry to `mcpServers`:

```json
{
  "mcpServers": {
    "pdfgeny": {
      "type": "streamableHttp",
      "url": "https://pdfgeny.com/mcp",
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

3. With an API key, add a header to the same entry:

```json
"headers": { "Authorization": "Bearer YOUR_PDFGENY_API_KEY" }
```

4. Save the file. Cline connects and lists the tools.

## Check

Ask Cline: "List the PDFGeny invoice templates and show the fields of one of them."

If the client has no remote MCP support, use the local stdio bridge from the README: `npx -y github:blureshot/pdfgeny-mcp` (Node 18+).
