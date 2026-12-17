import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { recommendCatsTool } from "./tools/recommendCats.tool.ts";

const NWS_API_BASE = "https://api.weather.gov";
const USER_AGENT = "weather-app/1.0";

// create server instance

const server = new McpServer({
    name : "tiny-cats",
    version : "1.0.0"
});

server.registerTool(
    "recommend_cats",
    {
        title : "recommend_cats",
        description : "Recommend a Cat breed according to Inputs",
        inputSchema : {
            kidsFriendly : z.boolean(),
            apartmentFriendly : z.boolean(),
        },
    },
    async ({kidsFriendly,apartmentFriendly}) =>{
        const result = await recommendCatsTool(kidsFriendly,apartmentFriendly);
        return {
            content : [
            {
                type : "text",
                text : JSON.stringify(result),
            }
        ]
        }
    },
);

console.log("Tiny Cats MCP Running");