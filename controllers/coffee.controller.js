import { Coffee } from "../models/coffee.model.js";

export function getMenu(req, res) {
  const { maxPrice } = req.query;
  const menu = Coffee.getAll({ maxPrice });
  return res.status(200).json(menu);
}

export function getCoffeeById(req, res) {
  const id = Number(req.params.id);
  const coffee = Coffee.getById(id);

  if (!coffee) {
    return res.status(404).json({ message: "Coffee not found" });
  }

  return res.status(200).json(coffee);
}

export function createCoffee(req, res) {
  const validation = Coffee.validate(req.body);

  if (!validation.isValid) {
    return res.status(400).json({ message: validation.message });
  }

  const newCoffee = Coffee.create(validation.data);
  return res.status(201).json(newCoffee);
}

export function replaceCoffee(req, res) {
  const id = Number(req.params.id);
  const validation = Coffee.validate(req.body);

  if (!validation.isValid) return res.status(400).json({ message: validation.message });

  const updatedCoffee = Coffee.replace(id, validation.data);

  if (!updatedCoffee) {
    return res.status(404).json({ message: "Coffee not found" });
  }

  return res.status(200).json(updatedCoffee);
}

export function updateCoffee(req, res) {
  const id = Number(req.params.id);
  const validation = Coffee.validate(req.body, { partial: true });

  if (Object.keys(validation.data || {}).length === 0) {
    return res.status(400).json({ message: "Nothing to update" });
  }

  const updatedCoffee = Coffee.update(id, validation.data);
  if (!updatedCoffee) {
    return res.status(404).json({ message: "Coffee not found" });
  }

  return res.status(200).json(updatedCoffee);
}

export function deleteCoffee(req, res) {
  const id = Number(req.params.id);
  const deleted = Coffee.delete(id);

  if (!deleted) return res.status(404).json({ message: "Coffee not found" });
  return res.status(204).send();
}

export function clearAllCoffee(req, res) {
  Coffee.clearAll();
  return res.status(204).send();
}
