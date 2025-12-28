# Uravugal - Your Caring Grocery Store 🥬

A modern, mobile-responsive grocery delivery web application built with **React**, **TypeScript**, **Redux Toolkit**, and **TailwindCSS**.

Inspired by the UX of Zepto but with original design and architecture, Uravugal conveys care, support, and community through a green-based, friendly design.

## 🌿 Features

### Core Functionality
- ✅ **Product Listing** - Grid and list view modes
- ✅ **Search & Filter** - Real-time search with debounce, category filtering, price range, stock status
- ✅ **Sorting** - By price, rating, newest, name
- ✅ **Product Details** - Comprehensive product information page
- ✅ **Shopping Cart** - Add/remove items, update quantities
- ✅ **Cart Persistence** - Redux state + localStorage
- ✅ **Responsive Design** - Mobile-first, works on all devices
- ✅ **Localization** - English & Tamil support with i18next
- ✅ **Dark/Light Theme Ready** - Theme infrastructure in place

### Technical Highlights
- TypeScript interfaces for type safety
- Redux Toolkit for state management
- Mock API with Express backend
- Clean, modular component architecture
- Custom React hooks for reusable logic
- Intersection Observer for lazy loading
- Debounced search for performance
- Environment-based API configuration

## 📁 Project Structure

```
Uravugal/
├── frontend/                    # React + TypeScript frontend
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── Header.tsx      # Navigation header with search
│   │   │   ├── Footer.tsx      # App footer
│   │   │   ├── ProductCard.tsx # Product card component
│   │   │   ├── SearchAndFilter.tsx
│   │   │   ├── Sidebar.tsx     # Mobile sidebar navigation
│   │   │   └── index.ts        # Component exports
│   │   ├── pages/              # Page components
│   │   │   ├── Home.tsx        # Main product listing page
│   │   │   ├── Cart.tsx        # Shopping cart page
│   │   │   ├── ProductDetails.tsx # Product detail page
│   │   │   └── index.ts        # Page exports
│   │   ├── store/              # Redux store
│   │   │   ├── index.ts        # Store configuration
│   │   │   ├── productsSlice.ts # Products state & actions
│   │   │   ├── cartSlice.ts    # Cart state & actions
│   │   │   ├── uiSlice.ts      # UI state & actions
│   │   │   └── localeSlice.ts  # Locale state & actions
│   │   ├── hooks/              # Custom React hooks
│   │   │   └── useCustom.ts    # Redux, localStorage, debounce hooks
│   │   ├── services/           # API layer
│   │   │   └── productService.ts
│   │   ├── locales/            # Internationalization
│   │   │   ├── en.json         # English translations
│   │   │   ├── ta.json         # Tamil translations
│   │   │   └── i18n.ts         # i18next configuration
│   │   ├── types/              # TypeScript interfaces
│   │   │   └── index.ts
│   │   ├── App.tsx             # Main app component
│   │   ├── main.tsx            # React entry point
│   │   └── index.css           # Global styles
│   ├── index.html              # HTML entry point
│   ├── vite.config.ts          # Vite configuration
│   ├── tailwind.config.js       # TailwindCSS configuration
│   ├── postcss.config.js        # PostCSS configuration
│   ├── tsconfig.json           # TypeScript configuration
│   └── package.json            # Frontend dependencies
│
├── backend/                     # Node.js + Express backend
│   ├── src/
│   │   ├── types/              # TypeScript interfaces
│   │   │   └── index.ts
│   │   ├── data/               # Mock data
│   │   │   └── mockData.ts     # Products & categories
│   │   ├── routes/             # API routes
│   │   │   └── products.ts     # Product endpoints
│   │   ├── middleware/         # Express middleware
│   │   │   └── errorHandler.ts
│   │   └── server.ts           # Express server
│   ├── tsconfig.json           # TypeScript configuration
│   ├── .env                    # Environment variables
│   └── package.json            # Backend dependencies
│
├── README.md                    # This file
└── ARCHITECTURE.md             # Architecture documentation
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn
- Git

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Frontend will be available at **http://localhost:5173**

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Backend will be available at **http://localhost:5000**

### Full Application Setup (Both Frontend & Backend)

```bash
# Terminal 1: Start Backend
cd backend
npm install
npm run dev

# Terminal 2: Start Frontend
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## 📋 Environment Variables

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

### Backend (.env)
```
PORT=5000
NODE_ENV=development
```

## 🏗️ Architecture & Key Design Decisions

### Redux State Management
```
Store Structure:
├── products
│   ├── items (all products)
│   ├── filteredItems (filtered results)
│   ├── categories
│   ├── filters (active filters)
│   ├── sortBy (current sort)
│   └── loading/error states
├── cart
│   ├── items (cart items)
│   ├── totalPrice
│   └── totalQuantity
├── ui
│   ├── sidebarOpen
│   ├── modalOpen
│   ├── viewMode (grid/list)
│   └── theme
└── locale
    ├── language (en/ta)
    └── direction (ltr/rtl)
```

### Key Architectural Decisions

1. **Separated Filtered Items**: Products store maintains both `items` (all products) and `filteredItems` (current filtered results) for better UX performance.

2. **Service Layer**: All API calls go through `productService.ts`, making it easy to swap mock API with real backend.

3. **Custom Hooks**: Reusable logic in custom hooks (`useDebounce`, `useLocalStorage`, `useAppDispatch`, etc.) for component reusability.

4. **Persistent Cart**: Uses Redux state with localStorage fallback to maintain cart across sessions.

5. **i18next Localization**: Complete i18n setup with English and Tamil support, stored in JSON for easy maintenance.

6. **Mobile-First Responsive**: TailwindCSS utility classes with mobile-first breakpoints.

7. **Soft Design System**: Green color palette with soft shadows and rounded corners for a caring, friendly appearance.

## 🎨 Design System

### Color Palette
- **Primary Green**: `#22c55e` (base), `#16a34a` (darker), `#15803d` (darkest)
- **Soft Gray**: For backgrounds and text
- **White**: Clean cards and surfaces
- **Red Accent**: For destructive actions (delete, remove)

### Typography
- Font: Inter (system-ui fallback)
- Weights: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Components
- Rounded cards with soft shadows
- Smooth transitions (200ms default)
- Consistent spacing using TailwindCSS scale
- Accessible color contrasts

## 📱 API Endpoints

### Products
- `GET /api/products` - Fetch all products
- `GET /api/products/:id` - Fetch single product
- `GET /api/products/search?q=query` - Search products
- `GET /api/products/category/:categoryId` - Get products by category
- `GET /api/categories` - Fetch all categories

### Response Format
```json
{
  "success": true,
  "data": [...],
  "message": "Operation successful"
}
```

## 🌐 Localization

### Supported Languages
- **English** (`en`) - Default
- **Tamil** (`ta`) - Full RTL support

### Translation Files
- `src/locales/en.json` - English translations
- `src/locales/ta.json` - Tamil translations

### Using Translations in Components
```tsx
import { useTranslation } from 'react-i18next';

export const MyComponent = () => {
  const { t } = useTranslation();
  
  return <button>{t('common.addToCart')}</button>;
};
```

### Switching Language
Language preference is saved in localStorage and Redux store. Use the language toggle in the header.

## 🔧 Development

### Adding a New Component
1. Create component in `frontend/src/components/`
2. Export from `frontend/src/components/index.ts`
3. Import and use in pages

### Adding New Product
Update `backend/src/data/mockData.ts` and restart backend.

### Adding New Translation Keys
1. Add to both `en.json` and `ta.json`
2. Use in components via `useTranslation()` hook

### Running Tests (Future)
```bash
npm run test
```

## 📦 Dependencies

### Frontend
- **react** - UI library
- **react-dom** - React DOM rendering
- **react-router-dom** - Routing
- **@reduxjs/toolkit** - State management
- **react-redux** - Redux React bindings
- **i18next** - Internationalization
- **react-i18next** - i18n for React
- **axios** - HTTP client
- **tailwindcss** - Utility-first CSS
- **lucide-react** - Icon library
- **vite** - Build tool

### Backend
- **express** - Web framework
- **cors** - CORS middleware
- **morgan** - HTTP request logger
- **dotenv** - Environment variables

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Upload dist/ folder
```

### Backend (Heroku/Railway)
```bash
npm run build
npm start
```

## 📝 License

MIT License - Feel free to use for personal and commercial projects.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues or questions:
1. Check existing issues on GitHub
2. Create a new issue with detailed description
3. Email: support@uravugal.com (for production)

## 🎯 Future Enhancements

- [ ] User authentication
- [ ] Real database integration (MongoDB/PostgreSQL)
- [ ] Payment gateway integration
- [ ] Order management
- [ ] User reviews & ratings
- [ ] Wishlist functionality
- [ ] Real-time notifications
- [ ] Admin dashboard
- [ ] Analytics dashboard
- [ ] Recommendation engine
- [ ] Multiple language support (expand beyond Tamil)
- [ ] Dark mode toggle

## 🙏 Acknowledgments

- Inspired by Zepto's excellent UX
- Icon library: Lucide React
- UI Framework: TailwindCSS
- State Management: Redux Toolkit

---

Made with ❤️ for the community. **Uravugal** - Your Caring Grocery Store 🥬
