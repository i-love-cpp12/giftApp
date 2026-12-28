import app from "./app.js";

const orders: Record<string, any>[] = [];

app.get("/test", (req, res) => {
    res.status(200).json({"status": "dziala"});
})

app.post("/order", (req, res) => {
    const newOrder = {id: Date.now(), ...req.body}; 
    orders.push(newOrder);
    res.status(200).json({"status": "zapisano dane", "order": newOrder});
})
app.get("/order", (req, res) => {
    res.status(200).json({"orders": orders});
})