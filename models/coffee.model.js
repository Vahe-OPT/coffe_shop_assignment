export class Coffee {
  static menu = [
    { id: 1, name: "Espresso", price: 3 },
    { id: 2, name: "Latte", price: 4.5 },
    { id: 3, name: "Americano", price: 6 },
  ];

  static validate(payload, { partial = false } = {}) {
    const data = {};
    if (!partial && !payload?.name) {
      return {
        isValid: false,
        message: "Name is required",
        data: null,
      };
    }
    if (payload?.name !== undefined) {
      data.name = String(payload.name).trim();
    }
    if (payload?.price !== undefined) {
      data.price = Number(payload.price);
    }

    return {
      isValid: true,
      message: null,
      data,
    };
  }
  static getAll({ maxPrice } = {}) {
    let items = [...this.menu];

    if (maxPrice !== undefined) {
      const parsedMaxPrice = Number(maxPrice);

      if (Number.isFinite(parsedMaxPrice)) {
        items = items.filter((coffee) => coffee.price <= parsedMaxPrice);
      }
    }

    return items;
  }

  static getById(id) {
    return this.menu.find((coffee) => coffee.id === id) || null;
  }

  static create(data) {
    const nextId =
      this.menu.length > 0
        ? Math.max(...this.menu.map((coffee) => coffee.id)) + 1
        : 1;

    const newCoffee = {
      id: nextId,
      ...data,
    };

    this.menu.push(newCoffee);
    return newCoffee;
  }

  static replace(id, data) {
    const coffee = this.getById(id);

    if (!coffee) {
      return null;
    }

    coffee.name = data.name;
    coffee.price = data.price;
    return coffee;
  }

  static update(id, data) {
    const coffee = this.getById(id);

    if (!coffee) {
      return null;
    }

    if (data.name !== undefined) {
      coffee.name = data.name;
    }

    if (data.price !== undefined) {
      coffee.price = data.price;
    }

    return coffee;
  }

  static delete(id) {
    const index = this.menu.findIndex((coffee) => coffee.id === id);

    if (index === -1) {
      return false;
    }

    this.menu.splice(index, 1);
    return true;
  }

  static clearAll() {
    this.menu = [];
  }
}
