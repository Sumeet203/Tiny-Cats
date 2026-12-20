import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { getAllCatsTool, recommendCatsTool } from "./tools/recommendCats.tool.ts";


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
server.registerTool(
    "get_all_cats",
    {
        title : "Get All Cats",
        description : "Get All Cats",
    },
    async () =>{
        const result = await getAllCatsTool();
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

const transporter = new StdioServerTransport();
await server.connect(transporter);

console.error("Tiny Cats MCP Running");