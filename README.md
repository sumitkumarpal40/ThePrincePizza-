# 🍕 THE Prince Pizza - Online Ordering Platform

A complete, responsive, and feature-rich pizza ordering web application. This project includes both a **Customer Panel** for ordering and an **Admin Dashboard** for complete restaurant management.

## 🚀 Features

### 🛒 Customer Panel
* **Responsive UI:** Bright, premium, mobile-first design with bottom navigation.
* **Menu & Search:** Browse categories, filter (Veg/Non-Veg), and search products.
* **Complex Customization:** Choose sizes, crusts, toppings, and add-ons with dynamic pricing.
* **Cart & Checkout:** Apply coupons, calculate distance-based delivery fees, and place demo orders.
* **User Accounts:** Save addresses, track order status, and view order history.
* **Wishlist:** Save favorite items for later.
* **Reviews:** Rate and review delivered orders.

### 🛡️ Admin Dashboard
* **Menu Management:** Add, edit, or disable products, categories, sizes, crusts, and toppings.
* **Order Management:** View incoming orders and update their real-time status (Preparing, Out for Delivery, etc.).
* **Marketing:** Create promo codes (Coupons), Offers, and Combo meals.
* **Settings:** Control restaurant open/close status, delivery radius, and minimum order values.

## 💻 Tech Stack
* **Frontend:** React 18, Vite, TypeScript
* **Styling:** Tailwind CSS, Framer Motion (Animations), Lucide React (Icons)
* **State Management:** React Context API + LocalStorage (Zero-backend architecture for demo purposes)
* **Routing:** React Router v6

## ⚠️ Important Note on Architecture
This project is currently designed as a **Frontend Demonstration**. 
It uses the browser's `localStorage` to simulate a database. This means the Admin Panel and Customer Panel sync perfectly in the same browser, but data will not persist across different devices. 

*For a production environment, this frontend can easily be connected to Firebase, Supabase, or a custom Node.js/MongoDB backend.*

## 🛠️ How to Run Locally

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## 👨‍💻 Author
Built with ❤️ for THE Prince Pizza.
