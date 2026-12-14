# MCP publishing inventory

Last checked 2026-12-14. Use this table for current distribution. The November notes below are historical.

All six connectors use hosted Streamable HTTP and browser OAuth. Sign in with a product account and workspace access. Pricing and permissions depend on the product. Expert Desk and Forward Deployed share Core. Choose one in each client.

## Distribution

| Product | Official MCP Registry | Claude | VS Code | Open VSX | MCPServers.org |
|---|---|---|---|---|---|
| HyperLake | [0.4.0](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.cerebrixos-org%2Fhyperlake/versions/latest) | [Listed](https://claude.ai/directory/hyperlake) | [1.0.0](https://marketplace.visualstudio.com/items?itemName=cerebrixos.hyperlake-mcp) | [Verified](https://open-vsx.org/extension/cerebrixos/hyperlake-mcp) | [Listed](https://mcpservers.org/servers/pypi-org-project-hyperlake) |
| PulseLake Experience Ops | [1.0.0](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.cerebrixos-org%2Fpulselake/versions/latest) | [Listed](https://claude.ai/directory/pulselake-ai-native-os-for-market-researchers) | [1.0.0](https://marketplace.visualstudio.com/items?itemName=cerebrixos.pulselake-mcp) | [Verified](https://open-vsx.org/extension/cerebrixos/pulselake-mcp) | Submitted Dec 14 |
| Trazio | [1.0.1](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.cerebrixos-org%2Ftrazio/versions/latest) | [Listed](https://claude.ai/directory/trazio) | [1.0.0](https://marketplace.visualstudio.com/items?itemName=cerebrixos.trazio-mcp) | [Verified](https://open-vsx.org/extension/cerebrixos/trazio-mcp) | Submitted Dec 14 |
| Watchtower | [1.0.0](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.cerebrixos-org%2Fwatchtower/versions/latest) | [Listed](https://claude.ai/directory/watchtower) | [1.0.0](https://marketplace.visualstudio.com/items?itemName=cerebrixos.watchtower-mcp) | [Verified](https://open-vsx.org/extension/cerebrixos/watchtower-mcp) | Submitted Dec 14 |
| Expert Desk | [1.0.0](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.cerebrixos-org%2Fcerebrixos-expert-desk/versions/latest) | [Listed](https://claude.ai/directory/cerebrixos-expert-desk) | [1.0.0](https://marketplace.visualstudio.com/items?itemName=cerebrixos.expert-desk-mcp) | [Verified](https://open-vsx.org/extension/cerebrixos/expert-desk-mcp) | Submitted Dec 14 |
| Forward Deployed | [1.0.0](https://registry.modelcontextprotocol.io/v0.1/servers/work.forwardeployed%2Fforward-deployed/versions/latest) | [Listed](https://claude.ai/directory/forward-deployed) | [1.0.0](https://marketplace.visualstudio.com/items?itemName=cerebrixos.forward-deployed-mcp) | [Verified](https://open-vsx.org/extension/cerebrixos/forward-deployed-mcp) | [Listed](https://mcpservers.org/servers/forwardeployed-work-faq) |
| CerebrixOS MCP Suite | — | — | [1.1.0](https://marketplace.visualstudio.com/items?itemName=cerebrixos.cerebrixos-mcp) | [Verified](https://open-vsx.org/extension/cerebrixos/cerebrixos-mcp) | — |

VS Code versions refer to extension packages. Registry versions refer to server manifests. Open VSX verified refers to publisher identity. The HyperLake directory entry links to the Python package. PulseLake Experience Ops is separate from the PulseLake FAQ and simulation listings. Check the four free submissions by December 28 before resubmitting.

## Connection checks

| Product | MCP endpoint | OAuth metadata | Glama |
|---|---|---|---|
| HyperLake | `https://mcp.hyperlake.cloud/hyperlake-mcp` | [200, resource matches](https://mcp.hyperlake.cloud/.well-known/oauth-protected-resource/hyperlake-mcp) | [Unhealthy](https://glama.ai/mcp/connectors/io.github.cerebrixos-org/hyperlake) |
| PulseLake Experience Ops | `https://mcp.pulselake.co/pulselake-experience-mcp` | [200, resource matches](https://mcp.pulselake.co/.well-known/oauth-protected-resource/pulselake-experience-mcp) | [Unhealthy](https://glama.ai/mcp/connectors/io.github.cerebrixos-org/pulselake) |
| Trazio | `https://trazio.cerebrixos.com/mcp` | [200, resource matches](https://trazio.cerebrixos.com/.well-known/oauth-protected-resource/mcp) | [Healthy](https://glama.ai/mcp/connectors/io.github.cerebrixos-org/trazio) |
| Watchtower | `https://watchtower.cerebrixos.com/mcp` | [200, resource matches](https://watchtower.cerebrixos.com/.well-known/oauth-protected-resource/mcp) | [Unhealthy](https://glama.ai/mcp/connectors/io.github.cerebrixos-org/watchtower) |
| Expert Desk | `https://cerebrixos.com/mcp` | [200, resource matches](https://cerebrixos.com/.well-known/oauth-protected-resource/mcp) | [Unhealthy](https://glama.ai/mcp/connectors/com.cerebrixos/cerebrix-os-expert-desk) |
| Forward Deployed | `https://forwardeployed.work/mcp` | [200, resource matches](https://forwardeployed.work/.well-known/oauth-protected-resource/mcp) | [Unhealthy](https://glama.ai/mcp/connectors/work.forwardeployed/forward-deployed) |

Glama statuses reflect its own automated checks on December 14, 2026. A failed check may indicate missing authorization for the monitor. It does not establish an outage.

Check that each metadata response names the exact endpoint in its resource field. This checks discovery only. For an end-to-end check, use a designated test workspace, complete OAuth, list tools and verify a non-billable read. Record the date and outcome separately. Never commit credentials, reviewer accounts or private workspace data.

## Directory coverage

- [HyzenPro](https://hyzenpro.com/submit-mcp-server/) confirmed five free submissions on December 14. HyperLake, PulseLake Experience Ops, Trazio, Watchtower and Expert Desk are awaiting editorial review. Forward Deployed is an alternate address for Core.
- MCP Servers Atlas lists [HyperLake](https://mcpserversatlas.com/mcp-server/hyperlake-mcp), [PulseLake Experience Ops](https://mcpserversatlas.com/mcp-server/pulselake-experience-ops-mcp), [Trazio](https://mcpserversatlas.com/mcp-server/trazio-mcp), [Watchtower](https://mcpserversatlas.com/mcp-server/watchtower-io-github-cerebrixos-org-mcp) and [Forward Deployed](https://mcpserversatlas.com/mcp-server/forward-deployed-mcp). Expert Desk entered review on December 14.
- [GitHub MCP Registry onboarding](https://github.com/github/github-mcp-server/discussions/1257) requested for the five upstream registry entries. Curation pending.
- [LobeHub](scripts/lobehub.mjs) publication requires the marketplace CLI on the browser host. Preview with `node scripts/lobehub.mjs`. Publication unconfirmed.

## Review receipts

| Connector | Hosted MCP Servers | Cline | TensorBlock |
|---|---|---|---|
| HyperLake | [Submitted #786](https://github.com/sylviangth/awesome-remote-mcp-servers/pull/786) | [Open #4807](https://github.com/cline/mcp-marketplace/issues/4807) | [Merged #6467](https://github.com/TensorBlock/awesome-mcp-servers/pull/6467) |
| PulseLake Experience Ops | [Submitted #787](https://github.com/sylviangth/awesome-remote-mcp-servers/pull/787) | [Open #4808](https://github.com/cline/mcp-marketplace/issues/4808) | [Merged #6470](https://github.com/TensorBlock/awesome-mcp-servers/pull/6470) |
| Trazio | [Submitted #788](https://github.com/sylviangth/awesome-remote-mcp-servers/pull/788) | [Open #4804](https://github.com/cline/mcp-marketplace/issues/4804) | [Merged #6471](https://github.com/TensorBlock/awesome-mcp-servers/pull/6471) |
| Watchtower | [Submitted #789](https://github.com/sylviangth/awesome-remote-mcp-servers/pull/789) | [Open #4806](https://github.com/cline/mcp-marketplace/issues/4806) | [Submitted #9589](https://github.com/TensorBlock/awesome-mcp-servers/issues/9589) |
| Expert Desk | [Submitted #790](https://github.com/sylviangth/awesome-remote-mcp-servers/pull/790) | [Open #4809](https://github.com/cline/mcp-marketplace/issues/4809) | Shared Core via Forward Deployed |
| Forward Deployed | [Submitted #790](https://github.com/sylviangth/awesome-remote-mcp-servers/pull/790) | [Open #4809](https://github.com/cline/mcp-marketplace/issues/4809) | [Merged #6472](https://github.com/TensorBlock/awesome-mcp-servers/pull/6472) |

- [Docker MCP Catalog #7417](https://github.com/docker/mcp-registry/pull/7417) is open for the five services, with Forward Deployed representing Core.
- Azure MCP Center has the [five-service onboarding request](https://github.com/Azure/mcp-center/issues/4#issuecomment-7032923236) and [Expert Desk alternate endpoint](https://github.com/Azure/mcp-center/issues/4#issuecomment-7685597227).
- [Expert Desk registry preparation](https://github.com/cerebrixos-org/brand-mcp-servers/pull/11) was followed by publication on December 14. The official registry lists version 1.0.0 as active at `https://cerebrixos.com/mcp`.
- The [combined hosted directory request](https://github.com/sylviangth/awesome-remote-mcp-servers/pull/340) was closed and replaced by the individual requests above. Shared numbers indicate one Core entry.
- MCP.Directory reports the repository was already submitted. PulseMCP has paused new submissions. MCP Market offered only paid submissions on December 14.
- [Kiro Registry](https://kiro.dev/mcp/) received five submissions on December 14. HyperLake, PulseLake Experience Ops, Trazio, Watchtower and CerebrixOS Expert Desk are awaiting review. Forward Deployed is named in the Core submission. [Install links](README.md#install-in-kiro) are available independently.
- [Remote MCP Servers #2582](https://github.com/jaw9c/awesome-remote-mcp-servers/pull/2582) is open for five services. Check the [older request](https://github.com/jaw9c/awesome-remote-mcp-servers/pull/1101) before updating.
- Gemini CLI, VS Code, Windsurf, Zed, Raycast, Goose and Continue installation instructions are in the [README](README.md). Client configuration alone does not establish marketplace approval.
- [Azure registry pipeline](.azure-pipelines/publish-mcp-registry.yml) validated and published Expert Desk in [run 1015](https://dev.azure.com/vc0602/Brand%20MCP%20Servers/_build/results?buildId=1015). Use the default branch and select only the intended folder.
- For every release, validate manifests with `python3 scripts/check_listings.py`, compare registry URLs and versions, then update the relevant row with a public receipt or listing. Leave unknown statuses unconfirmed.

<details>
<summary>Historical directory planning and CLI notes from November 2026</summary>

## Directory listings

Where each server is listed. Update this file when a listing goes live or changes. Checked 20 November 2026.

Status: **live**, **submitted** (waiting on review), **ready** (text prepared in [listings/](listings), not sent), **auto** (copied from the official MCP Registry once the server is published there), **n/a**.

| Directory | How to get listed | Who submits | HyperLake | PulseLake Experience Ops | Trazio | Forward Deployed | Watchtower |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Official MCP Registry](https://registry.modelcontextprotocol.io) | `server.json`, published with the [Publish to MCP Registry](.github/workflows/publish-mcp-registry.yml) workflow | Workflow, run by hand | ready | ready | ready | live (`work.forwardeployed/forward-deployed`) | ready |
| [GitHub MCP Registry](https://github.com/mcp) | Official registry entry, then an onboarding request in the github-mcp-server discussions | Owner (GitHub account) | after registry | after registry | after registry | ready | after registry |
| [Glama](https://glama.ai/mcp/connectors) | Add the connector URL, then claim it with `glama.json` or the Glama claim token | Owner (Glama account) | ready | ready | ready | ready | ready |
| [awesome-remote-mcp-servers (punkpeye)](https://github.com/punkpeye/awesome-remote-mcp-servers) | Pull request; needs a Glama connector badge first | PR | after Glama | after Glama | after Glama | after Glama | after Glama |
| [awesome-remote-mcp-servers (jaw9c)](https://github.com/jaw9c/awesome-remote-mcp-servers) | Pull request | PR | ready | ready | ready | ready | ready |
| [Docker MCP Catalog](https://hub.docker.com/mcp) | Pull request to docker/mcp-registry with `server.yaml`, `tools.json`, `readme.md` | PR | ready | ready | ready | ready | ready |
| [Cline MCP Marketplace](https://github.com/cline/mcp-marketplace) | Issue with repo link and 400 x 400 logo | Issue | ready | ready | ready | ready | ready |
| [Microsoft MCP Center](https://github.com/Azure/mcp-center) | Comment on issue #4 with server details | Issue comment | ready | ready | ready | ready | ready |
| [PulseMCP](https://www.pulsemcp.com) | Closed to submissions; imports from the official registry | none | auto | auto | auto | auto | auto |
| [mcp.directory](https://mcp.directory/submit) | Form with repo URL; also imports from the official registry | Owner | auto | auto | auto | auto | auto |
| [API Tracker](https://apitracker.io/mcp-servers) | Imports from the official registry | none | auto | auto | auto | auto | auto |
| [mcp.so](https://mcp.so/submit) | Web form (free queue, paid fast lane) | Owner | ready | ready | ready | ready | ready |
| [mcpservers.org](https://mcpservers.org/submit) | Web form (free queue, paid fast lane); also feeds wong2/awesome-mcp-servers | Owner | ready | ready | ready | ready | ready |
| [MCP Market](https://mcpmarket.com/submit) | Web form with repo URL (free queue, paid fast lane) | Owner | ready | ready | ready | ready | ready |
| [Smithery](https://smithery.ai/new) | Web form with the hosted URL; check status first, its gateway was reported shut down on 31 October 2026 | Owner (Smithery account) | check | check | check | check | check |
| [LobeHub](https://lobehub.com/mcp) | `lhm` CLI with browser sign-in | Owner | ready | ready | ready | ready | ready |
| [cursor.directory](https://cursor.directory) | Form with repo URL | Owner | ready | ready | ready | ready | ready |
| [Claude Connectors Directory](https://claude.com/docs/connectors/building/submission) | Product review: OAuth, tool annotations, privacy policy, icon, test account | Owner | later | later | later | later | later |
| [ChatGPT apps](https://developers.openai.com/apps-sdk) | Product review with verified publisher account | Owner | later | later | later | later | later |

Not used: `modelcontextprotocol/servers` (third-party list retired), `punkpeye/awesome-mcp-servers` (only servers whose source you can install; hosted servers go to the remote list), `wong2/awesome-mcp-servers` (takes no pull requests; use mcpservers.org), goose extensions (closed; uses the official registry), mcp-get (npm and PyPI packages only).

## CLIs

| CLI | Package | Runs the MCP server locally | Registry `packages` entry |
| --- | --- | --- | --- |
| HyperLake | [`@cerebrixos/hyperlake`](https://www.npmjs.com/package/@cerebrixos/hyperlake) | `hyperlake mcp serve --stdio` | Blocked: the package needs `"mcpName": "io.github.cerebrixos-org/hyperlake"` in its `package.json` |
| PulseLake Experience Ops | [`@cerebrixos/pulselake-experience`](https://www.npmjs.com/package/@cerebrixos/pulselake-experience) | `pulselake mcp serve --stdio` | Blocked: needs `"mcpName": "io.github.cerebrixos-org/pulselake"` |

Once a CLI release carries `mcpName`, add its `packages` block back to that product's `server.json` and publish a new version, so the registry and the directories that copy it show both the hosted and the local install.

</details>
