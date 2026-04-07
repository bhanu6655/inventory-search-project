# 🔍 Inventory Search — Surplus Product Finder

A full-stack web application for searching and filtering surplus inventory from multiple suppliers. Features a premium dark glassmorphism UI with real-time filtering by product name, category, and price range.

---

## 📸 Screenshots

### Initial State
![Initial State](screenshots/initial-state.png)

### Search Results
![Search Results](screenshots/search-results.png)

### No Results Found
![No Results](screenshots/no-results.png)

---

## 🛠️ Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Backend**  | Node.js, Express.js             |
| **Data**     | JSON (static dataset)           |
| **Styling**  | Custom CSS with CSS Variables, Glassmorphism, Gradient Accents |
| **Font**     | Inter (Google Fonts)            |

---

## ✨ Features

- **Product Search** — Case-insensitive, partial-match search by product name
- **Category Filter** — Filter by Furniture, Electronics, Stationery, or Office Supplies
- **Price Range Filter** — Set minimum and maximum price bounds
- **Input Validation** — Server-side validation returns clear error messages for invalid price ranges
- **Responsive Design** — Fully responsive layout that adapts to mobile, tablet, and desktop screens
- **Premium Dark UI** — Glassmorphism cards, animated gradient blobs, smooth micro-animations
- **Empty & Initial States** — User-friendly placeholder messages when no search has been performed or no results match
- **Error Handling** — Graceful error banner when the server is unreachable or returns an error

---

## 📁 Project Structure

```
inventory-search-project/
├── backend/
│   ├── data/
│   │   └── inventory.json      # Dataset with 15 surplus products
│   ├── server.js               # Express API server
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── index.html              # Main HTML page
│   ├── style.css               # All styles (dark theme, glassmorphism)
│   └── script.js               # Client-side search logic
├── screenshots/                # App screenshots for documentation
└── README.md
```

---

## 🚀 How to Run Locally

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- npm (comes with Node.js)

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/inventory-search-project.git
   cd inventory-search-project
   ```

2. **Install dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Start the server**
   ```bash
   node server.js
   ```

4. **Open the app**

   Visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔗 API Reference

### `GET /search`

Returns a filtered list of inventory products.

| Parameter   | Type   | Description                          |
|-------------|--------|--------------------------------------|
| `q`         | string | Search term for product name         |
| `category`  | string | Filter by category (case-insensitive)|
| `minPrice`  | number | Minimum price filter                 |
| `maxPrice`  | number | Maximum price filter                 |

**Example:**
```
GET /search?q=chair&category=Furniture&minPrice=50&maxPrice=200
```

**Error Response (400):**
```json
{
  "message": "Invalid price range: minPrice cannot be greater than maxPrice."
}
```
