import express from "express";
import userRouter from "./router/auth.router.js"

const app = express();

const PORT = process.env.port || 8000;

app.use(express.json());

app.get("/", (req, res) => {
    return res.json({ status: "success" });
});

app.use('/user', userRouter)

app.listen(PORT, () => console.log(`Server is listening of PORT: ${PORT}`));