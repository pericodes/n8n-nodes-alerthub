# n8n-nodes-alerthub

This is an n8n community node for [AlertHub](https://thealerthub.com), allowing you to easily send alerts and events from your workflows.

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n documentation.

## Operations

*   **Send Alert**: Send an event or alert to your AlertHub project with customizable levels (Info, Warning, Critical).

## Credentials

To use this node, you need your [Project Secret Key](https://app.thealerthub.com/projects). 
You can find this key in your AlertHub project settings.

## Usage

1.  Add the **AlertHub** node to your workflow.
2.  Enter your **Project Secret Key** in the node properties.
3.  Provide an **Event Title** (e.g. `User Signed Up`).
4.  (Optional) Add **Detailed Context** to describe the event further.
5.  Select the **Level**: Info, Warning, or Critical.
6.  (Optional) Specify a **Source** (e.g. `Stripe`).

## Resources

*   [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
*   [AlertHub Website](https://www.thealerthub.com/docs/getting-started)

## License

MIT
