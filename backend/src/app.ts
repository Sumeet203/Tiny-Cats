import express, {type Request,type Response} from "express"
import catsRoute from "./routes/cat.routes.ts";
import aiRoute from "./routes/ai.routes.ts";
import aiRecommendRoute from "./routes/aiRecommend.route.ts"
import mcpRoutes from "./routes/test-mcp.routes.ts";
const app = express();

app.use(express.json());


app.get("/",(req : Request,res : Response)=>{
    res.send({
        success : true,
        message : "Tiny cat backend is running"
    })
});

app.use("/api/cats",catsRoute);
app.use("/api/ai",aiRoute);
app.use("/api/ai",aiRecommendRoute);
app.use('/api/mcp',mcpRoutes);
export default app;