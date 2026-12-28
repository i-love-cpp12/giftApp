import app from "./app.js";

const orders: Record<string, any>[] = [];

app.get("/test", (req, res) => {
    res.status(200).json({"status": "dziala"});
})

app.post("/order", (req, res) => {
    orders.push(req.body);
    res.status(200).json({"status": "zapisano dane"});
})
app.get("/order", (req, res) => {
    res.status(200).json({"orders": orders});
})