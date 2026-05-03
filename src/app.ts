import express from "express"
import userMsg from "./services/graph.ai.service.js"

const app = express();

app.get("/health", (req, res)=>{
    res.status(200).json({
        status: "ok"
    })
})

app.get("/use-graph", async (req, res)=>{
    await userMsg("What is the capital of france!")
})

export default app;