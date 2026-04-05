# MCP Telegram Messenger

Send Telegram messages directly from Claude Desktop using a custom MCP server and n8n automation.

## How It Works

Claude Desktop → MCP Tool → n8n Webhook → Telegram Bot → Your Chat

1. Claude Desktop calls the `send_telegram` MCP tool
2. The MCP server POSTs the message to an n8n webhook
3. n8n forwards the message to your Telegram bot
4. The message arrives in your Telegram chat

## Project Structure
mcp-telegram-test1/
├── index.js              # MCP server with send_telegram tool
├── package.json          # Node.js dependencies
├── n8n-workflow.json     # n8n workflow (import this into n8n)
└── README.md             # This file

## Requirements

- [Node.js](https://nodejs.org/) (v18 or higher)
- [Claude Desktop](https://claude.ai/download)
- [n8n](https://n8n.io/) running locally on port 5678
- A Telegram Bot (created via [@BotFather](https://t.me/botfather))

## Setup

### 1. Install dependencies
```bash
cd mcp-telegram-test1
npm install
```

### 2. Import the n8n workflow
- Open n8n at `http://localhost:5678`
- Go to **Workflows → Import**
- Select `n8n-workflow.json`
- Add your Telegram bot token in the Telegram node credentials
- Set your Chat ID in the Telegram node
- Click **Publish** to activate

### 3. Register the MCP server in Claude Desktop
Add this to your `claude_desktop_config.json`:
```json
{
  "mcpServers": {
    "mcp-telegram-test1": {
      "command": "node",
      "args": ["C:\\Users\\eren\\mcp-telegram-test1\\index.js"]
    }
  }
}
```

### 4. Restart Claude Desktop
Close and reopen Claude Desktop so it picks up the new MCP server.

## Usage

In Claude Desktop, just say:
> "Send a Telegram message saying: Hello World!"

Claude will automatically use the `send_telegram` tool and the message will arrive in your Telegram chat.

## Tools

| Tool | Description |
|------|-------------|
| `send_telegram` | Sends a text message to the configured Telegram chat |