# ☕ Coffee Shop API

A RESTful API built with **Node.js** and **Express** to manage a coffee shop menu. Supports full CRUD operations, middleware layers, query filtering, admin protection, and professional MVC architecture.

---

## 📁 Project Structure

```
coffee-shop-api/
├── controllers/
│   └── coffee.controller.js     # Route logic / handlers
├── middleware/
│   ├── checkPremium.js          # Blocks high-price items without auth token
│   ├── checkAdmin.js            # Protects the clear-all route
│   └── logger.js                # Logs every request to console
├── models/
│   └── coffee.model.js          # Class-based model with static validate()
├── routes/
│   └── coffee.routes.js         # Express Router endpoint definitions
├── public/
│   └── index.html               # Live Menu static page (served by express.static)
├── .env                         # Environment variables (DO NOT COMMIT)
├── .env.example                 # Safe template to share env variable names
├── .gitignore                   # Excludes .env and node_modules
├── server.js                    # App entry point
└── README.md
```

---

## ⚙️ Setup & Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd coffee-shop-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory based on the provided `.env.example`:

```bash
cp .env.example .env
```

Then open `.env` and fill in your values:

```env
PORT=3000
ADMIN_PASSWORD=your_secret_password_here
```

| Variable         | Description                                              | Example          |
| ---------------- | -------------------------------------------------------- | ---------------- |
| `PORT`           | The port the server will run on                          | `3000`           |
| `ADMIN_PASSWORD` | Secret password required to access the `clear-all` route | `superSecret123` |

### 4. Start the server

```bash
# Development (with nodemon)
npm run dev

# Production
npm start
```

The server will be running at: `http://localhost:3000`

---

## 🛣️ API Endpoints

### Base URL: `http://localhost:3000`

| Method   | Endpoint           | Description                      | Auth Required    |
| -------- | ------------------ | -------------------------------- | ---------------- |
| `GET`    | `/menu`            | Get all menu items               | ❌               |
| `GET`    | `/menu?maxPrice=5` | Filter menu by max price         | ❌               |
| `POST`   | `/menu`            | Add a new coffee item            | ⚠️ Premium > $10 |
| `PUT`    | `/menu/:id`        | Replace a coffee item entirely   | ⚠️ Premium > $10 |
| `PATCH`  | `/menu/:id`        | Update only the price of an item | ⚠️ Premium > $10 |
| `DELETE` | `/menu/:id`        | Remove a coffee item             | ❌               |
| `POST`   | `/menu/clear-all`  | Delete every item on the menu    | 🔒 Admin only    |

---

## 📬 Request & Response Examples

### `GET /menu`

Returns all items on the menu.

**Response `200 OK`:**

```json
[
  { "id": 1, "name": "Espresso", "price": 3.0 },
  { "id": 2, "name": "Latte", "price": 4.5 }
]
```

---

### `GET /menu?maxPrice=4.00`

Returns only items at or below the specified price.

**Response `200 OK`:**

```json
[{ "id": 1, "name": "Espresso", "price": 3.0 }]
```

---

### `POST /menu`

Adds a new coffee item to the menu.

**Request Body:**

```json
{
  "name": "Cold Brew",
  "price": 5.0
}
```

**Response `201 Created`:**

```json
{
  "id": 3,
  "name": "Cold Brew",
  "price": 5.0
}
```

**Error `400 Bad Request`** (missing name):

```json
{ "error": "Name is required" }
```

---

### `PUT /menu/:id`

Replaces the full details of a specific coffee item.

**Request Body:**

```json
{
  "name": "Iced Latte",
  "price": 5.5
}
```

**Response `200 OK`:**

```json
{
  "id": 2,
  "name": "Iced Latte",
  "price": 5.5
}
```

---

### `PATCH /menu/:id`

Updates only the price of a specific coffee item.

**Request Body:**

```json
{ "price": 6.0 }
```

**Response `200 OK`:**

```json
{
  "id": 2,
  "name": "Latte",
  "price": 6.0
}
```

---

### `DELETE /menu/:id`

Removes a coffee item by ID.

**Response `204 No Content`**

---

### `POST /menu/clear-all`

⚠️ **Danger zone.** Wipes the entire menu. Requires the `x-admin-password` header.

**Request Header:**

```
x-admin-password: your_secret_password_here
```

**Response `200 OK`:**

```json
{ "message": "Menu cleared successfully." }
```

**Error `403 Forbidden`** (wrong or missing password):

```json
{ "error": "Forbidden: Invalid admin password." }
```

> Note: Failed attempts will log the attacker's IP address to the server console.

---

## 🔐 Authentication Headers

### Premium Middleware (`x-auth-token`)

Any coffee priced **above $10.00** requires this header on `POST`, `PUT`, and `PATCH` requests:

```
x-auth-token: your_token_here
```

Without it, the server returns `403 Forbidden`.

### Admin Middleware (`x-admin-password`)

Required **only** for `POST /menu/clear-all`:

```
x-admin-password: your_admin_password_from_env
```

---

## 🚦 Status Code Reference

| Code  | Meaning                                      |
| ----- | -------------------------------------------- |
| `200` | Success                                      |
| `201` | Resource created successfully                |
| `204` | Success, no content (used for DELETE)        |
| `400` | Bad request (e.g., missing required field)   |
| `403` | Forbidden (missing or invalid auth header)   |
| `404` | Resource not found                           |
| `500` | Internal server error (global error handler) |

---

## 🪵 Logging

Every incoming request is automatically logged to the console in this format:

```
[2026-03-04T10:30:00.000Z] GET /menu
[2026-03-04T10:30:05.000Z] POST /menu/clear-all
```

Failed admin access attempts additionally log the requester's IP:

```
⚠️  Unauthorized clear-all attempt from IP: ::1
```

---

## 🌐 Live Menu (Static Page)

Visit `http://localhost:3000` to see the live menu rendered as a static HTML page, served from the `public/` folder via `express.static`.

---

## 🛡️ Security Notes

- **Never commit your `.env` file.** It is listed in `.gitignore`.
- **Never commit `node_modules/`.** It is listed in `.gitignore`.
- Use `.env.example` to share the required variable names without exposing values.

---

## 🧪 Testing with Postman

1. Import the base URL `http://localhost:3000`
2. Test each endpoint using the examples above
3. For protected routes, add the required headers under the **Headers** tab in Postman
4. Verify correct status codes are returned for both valid and invalid requests

---

## 📦 Dependencies

| Package | Purpose                                            |
| ------- | -------------------------------------------------- |
| express | Web framework for routing & middleware             |
| dotenv  | Loads environment variables from `.env`            |
| nodemon | Auto-restarts server during development (dev only) |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

> Built with ☕ and Express.js
