# CerebrixOS Expert Desk

[Claude directory](https://claude.ai/directory/cerebrixos-expert-desk) · [Website](https://cerebrixos.com) · [Privacy](https://cerebrixos.com/privacy) · [Support](https://cerebrixos.com/contact)

Use the hosted Core service to assess a business process, research a market or prepare a report. Invite colleagues to contribute to an assessment and review the results together.

## Connect

Add `https://cerebrixos.com/mcp` to a client that supports Streamable HTTP and OAuth. Sign in to your CerebrixOS account and select the organization you want to work in. No local server is required.

```sh
claude mcp add --transport http cerebrixos-expert-desk https://cerebrixos.com/mcp
```

[Configuration examples](examples/) · [Setup instructions](llms-install.md) · [Tools](TOOLS.md)

This is the same hosted service as [Forward Deployed](../cerebrixos/). Either address works. Choose one per client to avoid duplicate tools.

## Try it

- List the research services available to my organization.
- Which questions should we ask our finance team about delayed invoices?
- Estimate the cost of a Canadian market sizing study and show me the quote.

## Permissions and costs

Depending on your role, tools can send invitations and messages, share contact information with a provider, publish reports, save files to a connected drive and change access or spending limits. File retention settings can delete expired files. Review each action when prompted. A quote covers one job. Starting work can spend credits and live advice can incur per-minute charges.
