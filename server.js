import "dotenv/config";
import express from "express";
import cors from "cors";
import { agregarPost, getPosts, addLike, eliminarPost } from "./src/lib/db/consultas.js";

const app = express();
const PORT = process.env.PORT || 5173;

app.use(cors());
app.use(express.json());

app.get("/posts", async (req, res) => {
    const posts = await getPosts();
    res.json(posts);
}); 

app.post("/posts", async (req, res) => {
    const post = await agregarPost(req.body);
    res.json(post);
});

app.put("/posts/like/:id", async (req, res) => {
    const post = await addLike(req.params.id);
    res.json(post);
});

app.delete("/posts/:id", async (req, res) => {
    const post = await eliminarPost(req.params.id);
    res.json(post);
});

app.listen(PORT, () => {
    console.log(`🚀 Server funcionando en http://localhost:${PORT}`);
});