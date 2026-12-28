import express from "express";
import cors from "cors"
const app = express();

app.use(express.json());
app.use(cors({
    "origin": "http://localhost:5173",
    "allowedHeaders": ["content-type"],
    "methods": ["POST", "GET", "DELETE", "PUT"]
}));

app.listen(3000, () => {
    console.log("Server listen at port 3000");
});

export default app;