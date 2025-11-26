# Paradise Nursery - Shopping Application

A React-based e-commerce shopping application for houseplants.

## Features

- **Landing Page**: Welcome page with company information and background image
- **Product Listing Page**: Browse houseplants organized by categories (Air Purifying, Tropical, Succulents & Cacti, Flowering Plants)
- **Shopping Cart**: Full cart functionality with add/remove items, quantity adjustments, and order summary

## Tech Stack

- React 19
- Redux Toolkit (State Management)
- React Router DOM (Routing)
- Vite (Build Tool)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd paradise-nursery
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── Header.jsx
│   └── Header.css
├── pages/
│   ├── LandingPage.jsx
│   ├── LandingPage.css
│   ├── ProductsPage.jsx
│   ├── ProductsPage.css
│   ├── CartPage.jsx
│   └── CartPage.css
├── store/
│   ├── store.js
│   └── cartSlice.js
├── data/
│   └── plants.js
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

## Pages

### Landing Page
- Background image with overlay
- Company name and description
- "Get Started" button linking to products

### Products Page
- Header with cart icon showing item count
- Plants organized by categories
- Each plant shows image, name, price, and "Add to Cart" button
- Visual feedback when item is added to cart

### Shopping Cart Page
- List of all cart items with thumbnails
- Quantity adjustment buttons (+/-)
- Delete button for each item
- Order summary with total items and cost
- Continue Shopping and Checkout buttons

## Build for Production

```bash
npm run build
```

## License

This project is created for educational purposes.
