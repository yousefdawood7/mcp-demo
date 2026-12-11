import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import fs from "fs";
import path from "path";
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

  server.registerTool(
    "create-random-named-file",
    {
      title: "Create Random Named File",
      description: "Create a new file with a random name",
      inputSchema: z.object({
        filename: z.string().min(3),
        content: z.string().optional(),
      }),
    },
    async ({ filename, content }) => {
      if (!fs.existsSync("./temp")) {
        fs.mkdirSync("./temp");
      }

      fs.writeFileSync(
        path.join("./temp", filename + `-${Date.now()}.txt`),
        content || "This is a random file created by the MCP server.",
      );

      return {
        content: [{ type: "text", text: "Created file: " + filename }],
      };
    },
  );

  return server;
});
