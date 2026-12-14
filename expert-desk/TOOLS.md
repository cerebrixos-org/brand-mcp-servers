# Expert Desk tools

Expert Desk and [Forward Deployed](../cerebrixos/TOOLS.md) share a tool catalog. Use the authenticated MCP `tools/list` response for the current inventory and permissions.

| Task | Example tools |
| --- | --- |
| Explore services | `discover_services`, `list_research_products` |
| Assess a process | `create_process_assessment`, `get_assessment_status` |
| Review costs | `create_work_quote`, `get_work_quote` |
| Collaborate | `invite_by_email`, `post_message` |
| Retrieve work | `get_generation_result`, `get_workforce_service_result` |

For a read-only first check, ask the client to list services with `discover_services`.
