# 🚀 Uravugal - Getting Started Guide

## ⚡ Quick Start (5 minutes)

### 1. Prerequisites Check
```bash
node --version    # Should be v16 or higher
npm --version     # Should be v8 or higher
```

### 2. Automated Setup (Recommended)

**Windows:**
```bash
setup.bat
```

**Linux/Mac:**
```bash
bash setup.sh
```

This will install all dependencies for both frontend and backend.

### 3. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Expected output: Uravugal Backend Server Started on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# Expected output: VITE v5.0.x ready in XXX ms ➜  Local: http://localhost:5173/
```

### 4. Open in Browser
Visit **http://localhost:5173**

---

## 📖 What You'll See

### Home Page
- 🥬 Green-themed hero banner
- 📦 6 product categories (grid view)
- 🔍 Search & filter functionality
- 📋 Product listings (20+ items)
- View toggle (grid/list)
- Sorting options

### Features to Try
1. **Search** - Type in search box (debounced, no lag)
2. **Filter** - Filter by category, price range, in-stock status
3. **Sort** - Sort by price, rating, newest
4. **Language** - Toggle between English & Tamil (RTL support)
5. **Add to Cart** - Click "Add to Cart" button
6. **View Cart** - Click cart icon in header
7. **Responsive** - Try on mobile view (F12 → Toggle Device Toolbar)

---

## 🗂️ Project Structure Overview

```
Uravugal/
├── frontend/           # React + TypeScript
│   ├── src/
│   │   ├── components/ # Header, Footer, ProductCard, etc.
│   │   ├── pages/      # Home, Cart, ProductDetails
│   │   ├── store/      # Redux slices
│   │   ├── locales/    # English & Tamil translations
│   │   └── services/   # API integration
│   └── package.json
├── backend/            # Node.js + Express
│   ├── src/
│   │   ├── routes/     # API endpoints
│   │   ├── data/       # Mock products & categories
│   │   └── server.ts
│   └── package.json
├── README.md           # Full documentation
├── ARCHITECTURE.md     # Design decisions
└── PROJECT_SUMMARY.md  # Completion summary
```

---

## 🔧 Manual Setup (If Script Fails)

### Backend Setup
```bash
cd backend
npm install
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## ✅ Verification Checklist

After startup, verify:

- [ ] Backend server running at `http://localhost:5000`
- [ ] Frontend server running at `http://localhost:5173`
- [ ] Home page loads with products visible
- [ ] Search box functional
- [ ] Category filter working
- [ ] Add to cart button works
- [ ] Cart page shows added items
- [ ] Language toggle switches between EN/TA

---

## 🎯 Key Pages & URLs

| URL | Page | What to Try |
|-----|------|-----------|
| http://localhost:5173 | Home | Browse products, search, filter |
| http://localhost:5173/product/prod_001 | Product Details | View full product info |
| http://localhost:5173/cart | Shopping Cart | View cart items, totals |

---

## 🌐 API Endpoints (Backend)

Test with curl or Postman:

```bash
# Get all products
curl http://localhost:5000/api/products

# Get single product
curl http://localhost:5000/api/products/prod_001

# Search products
curl "http://localhost:5000/api/search?q=tomato"

# Get categories
curl http://localhost:5000/api/categories

# Get products by category
curl http://localhost:5000/api/products/category/vegetables
```

---

## 📱 Mobile Testing

### With Browser DevTools
1. Open DevTools (F12 or Cmd+Opt+I)
2. Click "Toggle Device Toolbar" (Ctrl+Shift+M)
3. Select "iPhone" or "Samsung" preset
4. Refresh page

### Features to Test on Mobile
- Navigation drawer (hamburger menu)
- Responsive grid (2 columns on mobile)
- Touch-friendly buttons
- Mobile search bar

---

## 🌍 Language Switching

### English ↔ Tamil
1. Click language button in header (top right)
2. Choose "EN" or "TA"
3. Entire UI updates instantly
4. Selection persists on page refresh

### Supported Languages
- **English** (EN) - Left to Right
- **Tamil** (TA) - Right to Left

---

## 🛍️ Product Features

### Each Product Shows
- Product image
- Name & description
- Rating & review count
- Price (with discount if applicable)
- Original price (strikethrough if on sale)
- In-stock status
- Unit/quantity info
- Add/Remove from cart button

### Product Quantities
- Bananas: per dozen (₹50)
- Vegetables: per kg (₹30-60)
- Dairy: per unit (₹30-180)
- Beverages: per bottle/box (₹85-120)

---

## 🛒 Cart Management

### Cart Features
- View all items with quantities
- Update quantities (+/- buttons)
- Remove items
- View totals:
  - Subtotal
  - Tax (5%)
  - Delivery (₹50 or FREE if >₹500)
  - Final Total
- Clear entire cart
- Continue shopping link

---

## 🎨 Customization Quick Tips

### Change Brand Color
Edit `frontend/tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#yourcolor', // Change this
    600: '#darkercolor',
  }
}
```

### Add More Products
Edit `backend/src/data/mockData.ts`:
```typescript
export const PRODUCTS = [
  // Add new product object here
];
```

### Add New Language
1. Create `locales/xx.json` (replace xx with language code)
2. Add to `locales/i18n.ts` resources
3. Restart frontend

---

## 🐛 Common Issues & Solutions

### Issue: Port already in use
```bash
# Find process using port 5000 or 5173
lsof -i :5000    # macOS/Linux
netstat -ano | findstr :5000  # Windows

# Kill process or use different port
```

### Issue: Module not found error
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Vite not starting
```bash
# Clear vite cache
rm -rf frontend/.vite
npm run dev
```

### Issue: Backend not responding
```bash
# Check backend is running
curl http://localhost:5000/health

# Check CORS is enabled in backend/src/server.ts
```

---

## 📚 Documentation Files

- **README.md** - Full feature documentation & setup
- **ARCHITECTURE.md** - Technical architecture & design patterns
- **PROJECT_SUMMARY.md** - Completion status & features
- **GETTING_STARTED.md** - This file (quick reference)

---

## 🎯 Next Steps

### Learn the Codebase
1. Open `frontend/src/App.tsx` - Main application component
2. Check `store/index.ts` - Redux store setup
3. Review `components/Header.tsx` - Component example
4. Look at `locales/en.json` - Translation structure

### Extend the Application
1. Add new pages in `frontend/src/pages/`
2. Create new Redux slices in `store/`
3. Add API endpoints in `backend/src/routes/`
4. Add translations in `locales/` files

### Prepare for Production
1. Add authentication
2. Connect real database
3. Integrate payment gateway
4. Add unit tests
5. Configure environment variables
6. Deploy to Vercel/Netlify (frontend)
7. Deploy to Railway/Heroku (backend)

---

## 💡 Tips & Tricks

### Search Tips
- Search works on product name & description
- Results update as you type (debounced)
- Can combine with filters for better results

### Filter Tips
- Filters stack (combine multiple filters)
- "In Stock" checkbox for availability filter
- Price range slider for cost filtering

### Performance Tips
- Green theme uses soft shadows (lighter files)
- Images from Unsplash CDN
- Debounced search prevents lag
- Lazy loading ready for future enhancement

---

## 🆘 Getting Help

### Check These Resources
1. **README.md** - Main documentation
2. **ARCHITECTURE.md** - Technical deep dive
3. **PROJECT_SUMMARY.md** - Feature overview
4. Code comments in source files
5. Component prop documentation in TypeScript

### API Documentation
All endpoints return JSON in this format:
```json
{
  "success": true,
  "data": [...],
  "message": "Success message"
}
```

---

## 🎉 Ready to Code!

You now have a fully functional grocery store application!

Next steps:
1. ✅ Run the application
2. ✅ Explore the UI
3. ✅ Review the code structure
4. ✅ Customize to your needs
5. ✅ Deploy to production

---

**Questions?** Check the documentation files or review the well-commented source code.

**Happy coding!** 🚀

Uravugal - Your Caring Grocery Store 🥬
