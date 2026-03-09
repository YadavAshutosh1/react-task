# 📦 React Task - Frontend Project Guide

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **Vite** | Build tool & dev server (fast HMR) |
| **React** | UI library |
| **React Router DOM** | Client-side routing & protected routes |
| **Zustand** | Lightweight state management (cart & auth) |
| **Tailwind CSS v4** | Utility-first CSS framework |

---

## 📁 Project File Structure

```
react-task/
├── public/                        # Static assets
│   └── vite.svg
│
├── src/
│   ├── assets/                    # Images, icons, etc.
│   │   └── react.svg
│   │
│   ├── components/                # Reusable UI Components
│   │   ├── Header.jsx             # 🔹 Navbar with logo, nav links, cart icon (badge count)
│   │   ├── Hero.jsx               # 🔹 Promotional banner section
│   │   ├── ProductCard.jsx        # 🔹 Single product card (image, name, price, add to cart)
│   │   ├── ProductGrid.jsx        # 🔹 Grid layout that maps & renders ProductCards
│   │   ├── Footer.jsx             # 🔹 Footer with copyright & links
│   │   ├── CartItem.jsx           # 🔹 Single cart item row (qty controls, remove button)
│   │   └── ProtectedRoute.jsx     # 🔒 Route guard – redirects to Login if not authenticated
│   │
│   ├── pages/                     # Full Page Components (Routes)
│   │   ├── Login.jsx              # 🔑 Login form (email, password)
│   │   ├── Register.jsx           # 🔑 Register form (name, email, password)
│   │   ├── Home.jsx               # 🏠 Main page – assembles Header + Hero + ProductGrid + Footer
│   │   └── Cart.jsx               # 🛒 Cart page – shows cart items + Buy button (PROTECTED)
│   │
│   ├── store/                     # Zustand State Management
│   │   ├── useCartStore.js        # 🧠 Cart state: cartItems[], addToCart, removeFromCart, increaseQty, decreaseQty
│   │   └── useAuthStore.js        # 🧠 Auth state: user, isLoggedIn, login(), logout()
│   │
│   ├── data/                      # Mock / Dummy Data
│   │   └── products.js            # 📋 Mock product array (use until Intern 3's API is ready)
│   │
│   ├── services/                  # API Call Functions
│   │   └── api.js                 # 🌐 fetchProducts(), createBooking() – connects to Backend API
│   │
│   ├── App.jsx                    # ⚛️  Root component – React Router setup & all routes
│   ├── main.jsx                   # 🚀 Entry point – renders App into DOM
│   └── index.css                  # 🎨 Tailwind CSS import
│
├── index.html                     # HTML entry point
├── vite.config.js                 # Vite + Tailwind CSS plugin config
├── package.json                   # Dependencies & scripts
├── eslint.config.js               # ESLint configuration
└── PROJECT_GUIDE.md               # 📖 This file – project explanation
```

---

## 🔄 Application Flow

```
User Opens App
    │
    ├──→ /login          → Login Page
    ├──→ /register       → Register Page
    ├──→ /               → Home Page (Header + Hero + ProductGrid + Footer)
    │                         │
    │                         └── Click "Add to Cart" → Zustand addToCart()
    │
    └──→ /cart (Protected)
              │
              ├── Not Logged In → Redirect to /login
              └── Logged In → Show cart items
                                   │
                                   ├── +/- quantity → Zustand increaseQty/decreaseQty
                                   ├── Remove → Zustand removeFromCart
                                   └── "Buy Now" → POST to Booking API → console.log(response)
```

---

## 🧩 Component Breakdown

### 📄 Pages

| Page | Route | Description |
|---|---|---|
| `Login.jsx` | `/login` | Login form with email & password. On success → update auth store & redirect to Home. |
| `Register.jsx` | `/register` | Register form with name, email, password. On success → redirect to Login. |
| `Home.jsx` | `/` | Main landing page. Assembles Header, Hero, ProductGrid, Footer. |
| `Cart.jsx` | `/cart` | **Protected.** Displays cart items with quantity controls & Buy button. |

### 🧱 Components

| Component | Used In | Purpose |
|---|---|---|
| `Header.jsx` | Home | Navbar with logo, nav links, cart icon with item count badge. |
| `Hero.jsx` | Home | Promotional banner with CTA button. |
| `ProductCard.jsx` | ProductGrid | Displays single product with "Add to Cart" button. |
| `ProductGrid.jsx` | Home | Fetches products & renders a grid of ProductCards. |
| `Footer.jsx` | Home | Footer section with copyright info. |
| `CartItem.jsx` | Cart | Single row displaying cart item with qty controls & remove button. |
| `ProtectedRoute.jsx` | App (Router) | Checks auth → allows access or redirects to login. |

---

## 🧠 Zustand Stores

### `useCartStore.js` – Cart Management

```
State:
  cartItems: []    →  Array of { id, name, price, image, quantity }

Actions:
  addToCart(product)   →  Add product to cart (or +1 qty if already exists)
  removeFromCart(id)   →  Remove product from cart
  increaseQty(id)      →  Increase item quantity by 1
  decreaseQty(id)      →  Decrease item quantity by 1 (remove if qty becomes 0)
  clearCart()           →  Empty entire cart
```

### `useAuthStore.js` – Authentication State

```
State:
  user: null           →  Current logged-in user { name, email }
  isLoggedIn: false    →  Boolean authentication flag

Actions:
  login(userData)      →  Set user data & isLoggedIn = true
  logout()             →  Clear user & isLoggedIn = false
```

---

## 🌐 API Services (`services/api.js`)

| Function | Method | Endpoint | Description |
|---|---|---|---|
| `fetchProducts()` | GET | `/api/products` | Fetch all products from Backend (Intern 3's API) |
| `createBooking(cartData)` | POST | `/api/bookings` | Send cart items to Booking API & log response |

> **Note:** Jab tak Intern 3 ka backend ready nahi hota, tab tak `data/products.js` se mock data use karo.

---

## 🚀 How to Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

Dev server chalega `http://localhost:5173` par.

---

## 📝 Development Order (Suggested)

1. ✅ **Project Setup** – Vite + Tailwind + Zustand + React Router (DONE)
2. ⬜ **Zustand Stores** – `useAuthStore.js` aur `useCartStore.js` ka code likho
3. ⬜ **Auth Pages** – `Login.jsx` aur `Register.jsx` ka form UI banao
4. ⬜ **ProtectedRoute** – Auth check component implement karo
5. ⬜ **App.jsx Routing** – React Router setup karo with all routes
6. ⬜ **Mock Data** – `products.js` mein dummy products add karo
7. ⬜ **Home Page Layout** – Header, Hero, ProductGrid, Footer components banao
8. ⬜ **ProductCard** – Product display with "Add to Cart" button
9. ⬜ **Cart Page** – Cart items list with quantity controls & Buy button
10. ⬜ **API Integration** – Backend API connect karo (jab Intern 3 ready ho)

---

## ⚠️ Important Notes

- **Cart page protected hai** – sirf logged-in users access kar sakte hain
- **Mock data use karo** development ke liye jab tak backend ready nahi hota
- **Console.log** booking response Buy button click par
- **Tailwind CSS v4** use ho raha hai – `@import "tailwindcss"` se import hota hai `index.css` mein
- Zustand ka `@tailwindcss/vite` plugin `vite.config.js` mein already configured hai
