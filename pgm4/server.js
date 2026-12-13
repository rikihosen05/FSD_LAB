const express = require("express");
const app = express();
app.use(express.json());

let products = [{id: 1, name: "Laptop", price: 50000}];

app.get("/products", (req, res) => res.json(products));

app.post("/products", (req, res) => {
    products.push(req.body);
    res.json({message: "Product added", products});
});

app.put("/products/:id", (req, res) => {
    products = products.map(p => p.id == req.params.id ? req.body : p);
    res.json(products);
});

app.delete("/products/:id", (req, res) => {
    products = products.filter(p => p.id != req.params.id);
    res.json({message: "Product deleted", products});
});

app.listen(3000, () => console.log("Server running on port 3000"));
