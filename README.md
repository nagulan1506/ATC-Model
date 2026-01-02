# Add to Cart Application

A modern, responsive ReactJS application that allows users to browse products from the Fake Store API and manage their shopping cart through an intuitive modal interface.

## Features

- 🛍️ **Product Browsing**: Fetches and displays products from the Fake Store API
- 🛒 **Shopping Cart**: Add products to cart with duplicate detection
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Beautiful gradient designs with colorful, catchy fonts
- ⚠️ **Alert System**: Shows alert when trying to add duplicate items
- 🗑️ **Remove Items**: Remove products from cart via modal interface
- 📊 **Cart Counter**: Real-time cart count display in navbar

## Tech Stack

- **ReactJS** - Frontend framework
- **Tailwind CSS** - Utility-first CSS framework for styling
- **HTML/CSS** - Markup and styling
- **JavaScript** - Application logic
- **Fake Store API** - Product data source

## Installation

1. Clone the repository or navigate to the project directory

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Navigation bar with cart count
│   ├── ProductList.js     # Container for product cards
│   ├── ProductCard.js     # Individual product display
│   └── CartModal.js       # Modal for cart management
├── App.js                 # Main application component
├── index.js               # Application entry point
└── index.css              # Global styles and Tailwind imports
```

## Components

### App.js
Main component that manages:
- Product fetching from API
- Cart state management
- Modal open/close state
- Alert message handling

### Navbar
Displays the application title and cart button with item count badge.

### ProductList
Renders a responsive grid of product cards.

### ProductCard
Displays individual product information:
- Product image
- Title
- Price
- Rating
- Add to Cart button

### CartModal
Modal component that shows:
- All cart items
- Remove functionality
- Total price calculation
- Checkout button

## API Integration

The application uses the [Fake Store API](https://fakestoreapi.com/) to fetch product data:
- Endpoint: `https://fakestoreapi.com/products`
- Returns: Array of product objects with id, title, price, image, rating, etc.

## Features in Detail

### Add to Cart
- Click "Add to Cart" button on any product card
- Product is added to cart if not already present
- Alert message appears if product is already in cart

### Cart Management
- Click "Cart" button in navbar to open modal
- View all items in cart
- Remove items using "Remove" button
- See total price of all items

### Responsive Design
- Mobile-first approach
- Grid layout adapts to screen size:
  - Mobile: 1 column
  - Tablet: 2 columns
  - Desktop: 3-4 columns

## Styling

- **Fonts**: Poppins, Montserrat, and Nunito for catchy, modern typography
- **Colors**: Gradient themes using purple, pink, and red
- **Animations**: Smooth transitions and hover effects
- **Tailwind CSS**: Utility classes for rapid styling

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for educational purposes.

