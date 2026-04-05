import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "mcp-telegram",
  version: "1.0.0"
});

server.tool(
    "send_telegram",
    "Sends a message to telegram.",
    {
        message: z.string().describe("The message to send to Telegram")
    },
    async ({ message }) => {
        const response = await fetch("http://localhost:5678/webhook/send-telegram", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message })
        });
        
         if (!response.ok) {
            return { content: [{ 
                type: "text", 
                text: `Error: n8n returned status ${response.status}` }] };
        }

        return {
            content: [{
            type: "text",
            text: "Message sent to Telegram successfully!"
      }]
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);

// MCP server for sending Telegram messages via n8n