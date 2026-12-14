# CerebrixOS MCP servers

Documentation, client configuration and registry entries for the Model Context Protocol (MCP) servers from CerebrixOS companies. Expert Desk and Forward Deployed use separate addresses for the same Core service. This repository holds documentation only; the servers run as hosted services or ship in each product's own CLI.

| Product | What it does | Hosted connector | Docs |
| --- | --- | --- | --- |
| HyperLake | Manage and query your data lake: clusters, catalogs, access policy, apps and agents | `https://mcp.hyperlake.cloud/hyperlake-mcp` | [hyperlake/](hyperlake) |
| PulseLake Experience Ops | Create and review AI surveys and chat with Agent Copilots | `https://mcp.pulselake.co/pulselake-experience-mcp` | [pulselake/](pulselake) |
| Trazio | Ask your AI assistant about your logs, traces, security events, robot runs and video. Read-only | `https://trazio.cerebrixos.com/mcp` | [trazio/](trazio) |
| CerebrixOS Expert Desk | Assess business processes, request research and create reports | `https://cerebrixos.com/mcp` | [expert-desk/](expert-desk) |
| Forward Deployed | Research, strategy, financial models and decks, priced and approved per job | `https://forwardeployed.work/mcp` | [cerebrixos/](cerebrixos) |
| Watchtower | Watches reliability, change safety, security and cloud cost across your code and clouds | `https://watchtower.cerebrixos.com/mcp` | [watchtower/](watchtower) |

## Published Claude connectors

[Expert Desk](https://claude.ai/directory/cerebrixos-expert-desk) and [Forward Deployed](https://claude.ai/directory/forward-deployed) connect to the same Core service. Use one address per client. The four other published connectors are [HyperLake](https://claude.ai/directory/hyperlake), [PulseLake](https://claude.ai/directory/pulselake-ai-native-os-for-market-researchers), [Trazio](https://claude.ai/directory/trazio) and [Watchtower](https://claude.ai/directory/watchtower).

To add Expert Desk in Claude Code, run `claude mcp add --transport http expert-desk https://cerebrixos.com/mcp`. For other clients, use the Core examples with the Expert Desk URL.

Each hosted connector signs you in to your own tenant with OAuth and runs with your permissions. You need an account for the product.

## Install in Kiro

Choose one Core address (Expert Desk or Forward Deployed). Sign in with OAuth when prompted. Each configuration starts with an empty auto-approval list.

| Connector | Install | Privacy |
| --- | --- | --- |
| HyperLake | [Add to Kiro](https://kiro.dev/launch/mcp/add?name=hyperlake&config=%7B%22url%22%3A%22https%3A%2F%2Fmcp.hyperlake.cloud%2Fhyperlake-mcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D) | [Privacy policy](https://hyperlake.cloud/privacy) |
| PulseLake Experience Ops | [Add to Kiro](https://kiro.dev/launch/mcp/add?name=pulselake&config=%7B%22url%22%3A%22https%3A%2F%2Fmcp.pulselake.co%2Fpulselake-experience-mcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D) | [Privacy policy](https://www.pulselake.co/privacy) |
| Trazio | [Add to Kiro](https://kiro.dev/launch/mcp/add?name=trazio&config=%7B%22url%22%3A%22https%3A%2F%2Ftrazio.cerebrixos.com%2Fmcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D) | [Privacy policy](https://trazio.cerebrixos.com/privacy) |
| CerebrixOS Expert Desk | [Add to Kiro](https://kiro.dev/launch/mcp/add?name=expert-desk&config=%7B%22url%22%3A%22https%3A%2F%2Fcerebrixos.com%2Fmcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D) | [Privacy policy](https://cerebrixos.com/privacy) |
| Forward Deployed | [Add to Kiro](https://kiro.dev/launch/mcp/add?name=forward-deployed&config=%7B%22url%22%3A%22https%3A%2F%2Fforwardeployed.work%2Fmcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D) | [Privacy policy](https://cerebrixos.com/privacy) |
| Watchtower | [Add to Kiro](https://kiro.dev/launch/mcp/add?name=watchtower&config=%7B%22url%22%3A%22https%3A%2F%2Fwatchtower.cerebrixos.com%2Fmcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D) | [Privacy policy](https://cerebrixos.com/privacy) |

For setup help, email [support@cerebrixos.com](mailto:support@cerebrixos.com).

## Gemini CLI

Run `gemini extensions install https://github.com/cerebrixos-org/brand-mcp-servers` and review the extension before enabling it. This registers five hosted services. Core uses Expert Desk to avoid duplicate tools. Tool trust is off for every server. Use `/mcp` to check connections and follow OAuth prompts for the services you use.

## VS Code

Choose the connector you need and review the server URL before installing. Use just one of the two Core addresses.

- [Install hyperlake in VS Code](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522hyperlake%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fmcp.hyperlake.cloud%252Fhyperlake-mcp%2522%257D)
- [Install pulselake in VS Code](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522pulselake%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fmcp.pulselake.co%252Fpulselake-experience-mcp%2522%257D)
- [Install trazio in VS Code](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522trazio%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Ftrazio.cerebrixos.com%252Fmcp%2522%257D)
- [Install expert-desk in VS Code](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522expert-desk%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fcerebrixos.com%252Fmcp%2522%257D)
- [Install forward-deployed in VS Code](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522forward-deployed%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fforwardeployed.work%252Fmcp%2522%257D)
- [Install watchtower in VS Code](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522watchtower%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fwatchtower.cerebrixos.com%252Fmcp%2522%257D)

## Windsurf

Merge the entries you want into the `mcpServers` object in your MCP configuration, keeping any existing entries. To use Forward Deployed, replace the expert-desk entry with `"forward-deployed": {"serverUrl": "https://forwardeployed.work/mcp"}`. Sign in when prompted.

```json
{
  "mcpServers": {
    "hyperlake": {
      "serverUrl": "https://mcp.hyperlake.cloud/hyperlake-mcp"
    },
    "pulselake": {
      "serverUrl": "https://mcp.pulselake.co/pulselake-experience-mcp"
    },
    "trazio": {
      "serverUrl": "https://trazio.cerebrixos.com/mcp"
    },
    "expert-desk": {
      "serverUrl": "https://cerebrixos.com/mcp"
    },
    "watchtower": {
      "serverUrl": "https://watchtower.cerebrixos.com/mcp"
    }
  }
}
```

## Zed, Raycast, Goose and Continue

Choose one hosted connector from the table above. For Core, use either Expert Desk or Forward Deployed. These are manual setup instructions. They do not require installing the server locally.

- [Zed](https://zed.dev/docs/ai/mcp) — add a remote server under `context_servers` in settings. Merge the example with existing entries. Leave the authorization header unset for browser sign-in.
- [Raycast](https://manual.raycast.com/ai/model-context-protocol) — open **Install MCP Server**, select HTTP, enter the connector URL, then choose Dynamic OAuth and sign in.
- [Goose](https://goose-docs.ai/docs/getting-started/using-extensions/) — add a custom extension, choose Remote Extension (Streamable HTTP), paste the URL and follow the OAuth prompt.
- [Continue](https://docs.continue.dev/customize/mcp-tools) — configure a Streamable HTTP server as shown below. Use a client build that supports interactive OAuth. If sign-in is unavailable, do not paste tokens into a shared configuration.

### Zed settings example

```json
{
  "context_servers": {
    "expert-desk": { "url": "https://cerebrixos.com/mcp" }
  }
}
```

### Continue configuration example

```yaml
mcpServers:
  - name: Expert Desk
    type: streamable-http
    url: https://cerebrixos.com/mcp
```

Replace the name and URL together for another product. After connecting, check the available tools and confirm the workspace before approving actions. Charges depend on your product, plan and usage.

## Layout

Every product folder contains:

| File | Used by |
| --- | --- |
| `README.md` | Every directory; the listing page text |
| `TOOLS.md` | Readers and reviewers; list only tools the hosted connector exposes |
| `server.json` | The official MCP Registry, and the directories that copy from it |
| `glama.json` | Glama, to claim the listing |
| `llms-install.md` | Cline and other agents that install servers for a user |
| `icon.png` | 400 x 400 logo for Cline, Claude and other directories (Expert Desk uses [Core artwork](cerebrixos/icon.png)) |
| `examples/` | Client configuration for Cursor, VS Code, Cline, Windsurf and others |

[LISTINGS.md](LISTINGS.md) tracks which directories list each server, and [listings/](listings) holds the text to paste into each directory's form or pull request.

## Adding a product

1. Copy [`_template/`](_template) to a folder named after the product and replace every `PRODUCT_*` placeholder.
2. In `server.json`, set `name`, `title`, `description` (100 characters at most), `websiteUrl`, `version` and the `remotes` URL, and set `repository.subfolder` to the folder name.
3. List only tools that exist in the hosted connector in `TOOLS.md`.
4. Add a 400 x 400 `icon.png`.
5. Add a row to the table above, a column to [LISTINGS.md](LISTINGS.md) and an entry to each file in [listings/](listings).

## Support and security

Support goes through each product's website. Report security issues privately to the owner of the product concerned; do not open a public issue.

## License

Documentation and examples are MIT licensed. The products themselves are provided under their own terms.
