import express from "express";
const app = express();
const PORT = 3000;
app.use(express.json())

let menu = [
  { id: 1, name: "Espresso", price: 3.0 },
  { id: 2, name: "Latte", price: 4.5 },
  { id: 3, name: "Americano", price: 6 },
];

app.get("/menu", (req, res) => {
  res.status(200).json(menu);
});

app.get("/menu/:id", (req, res) => {
  const id = Number(req.params.id);
  const coffee = menu.find((item) => item.id === id);

  if (!coffee) {
    return res.status(404).json({ message: "Coffee not found" });
  }
  res.status(200).json(coffee);
});

app.post("/menu", (req, res) => {
  let { name, price } = req.body;
  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }
  const nextId =
    menu.length > 0 ? Math.max(...menu.map((coffee) => coffee.id)) + 1 : 1;
  const newCoffee = {
    id: nextId,
    name,
    price,
  };

  menu.push(newCoffee);
  res.status(201).json(newCoffee);
});

app.put("/menu/:id", (req, res) => {
  const id = Number(req.params.id);
  const coffee = menu.find((item) => item.id === id);

  if (!coffee) {
    return res.status(404).json({ message: "Coffee is missign" });
  }

  const { name, price } = req.body;

  coffee.name = name;
  coffee.price = price;
  res.status(200).json(coffee);
});

app.patch("/menu/:id", (req, res) => {
  const id = Number(req.params.id);
  const coffee = menu.find((item) => item.id === id);

  if (!coffee) {
    return res.status(404).json({ message: "Coffee is missing!" });
  }
  coffee.price = req.body.price;
  res.status(200).json(coffee);
});

app.delete("/menu/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = menu.findIndex((coffee) => coffee.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Coffee not found" });
  }
  const deletedCoffee = menu[index];
  menu.splice(index, 1);
  res.status(200).json(deletedCoffee);
});

app.use((req, res) => {
  res.status(404).json({ message: "Route doesnt exist" });
});

app.listen(PORT, () => {
  console.log(`Coffee Shop API is running on port http://localhost:${PORT}`);
});
