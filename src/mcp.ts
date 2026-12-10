import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import z from "zod";

serveStdio(() => {
  const server = new McpServer({ name: "weather", version: "1.0.0" });

  server.registerTool(
    "get-weather",
    {
      title: "Get Weather",
      description: "Get a weather for a city",
      inputSchema: z.object({ city: z.string().min(3) }),
    },
    async ({ city }) => {
      return {
        content: [{ type: "text", text: "This is the weather in: " + city }],
      };
    },
  );

  return server;
});
