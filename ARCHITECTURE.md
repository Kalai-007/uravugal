/**
 * ARCHITECTURE & KEY DECISIONS
 * 
 * This document explains the architectural choices made for Uravugal
 */

# Uravugal Architecture Guide

## Project Overview

Uravugal is a **full-stack grocery delivery application** built with modern web technologies. The project is split into **frontend** and **backend** for clear separation of concerns.

## Technology Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **State Management**: Redux Toolkit
- **Styling**: TailwindCSS with custom green theme
- **Routing**: React Router v6
- **Internationalization**: i18next (EN + TA)
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Data**: Mock data (ready for real DB integration)
- **Middleware**: CORS, Morgan logging

## State Management Architecture

### Redux Store Structure

```
┌─────────────────────────────────────┐
│           Redux Store               │
├─────────────────────────────────────┤
│ products/                           │
│  ├─ items (Product[])              │
│  ├─ filteredItems (Product[])      │
│  ├─ categories (Category[])        │
│  ├─ filters (FilterOptions)        │
│  ├─ sortBy (string)                │
│  ├─ loading (boolean)              │
│  └─ error (string | null)          │
├─────────────────────────────────────┤
│ cart/                               │
│  ├─ items (CartItem[])             │
│  ├─ totalPrice (number)            │
│  └─ totalQuantity (number)         │
├─────────────────────────────────────┤
│ ui/                                 │
│  ├─ sidebarOpen (boolean)          │
│  ├─ modalOpen (boolean)            │
│  ├─ viewMode ('grid'|'list')       │
│  └─ theme ('light'|'dark')         │
├─────────────────────────────────────┤
│ locale/                             │
│  ├─ language ('en'|'ta')           │
│  └─ direction ('ltr'|'rtl')        │
└─────────────────────────────────────┘
```

### Key Design Decisions

#### 1. **Separated Filtered Items**
- **Decision**: Store maintains both `items` and `filteredItems`
- **Reason**: Allows instant filter application without re-rendering all products
- **Benefit**: Better performance, smoother UX

#### 2. **Persistent Cart with Dual Layer**
- **Decision**: Redux state + localStorage synchronization
- **Reason**: Redux for real-time updates, localStorage for persistence across sessions
- **Implementation**: Cart state syncs to localStorage on every change

#### 3. **Async Thunks for API Calls**
- **Decision**: Redux Thunks instead of middleware like Redux-Saga
- **Reason**: Simpler setup, less boilerplate, sufficient for app scale
- **Alternative**: Redux-Saga for more complex async flows

## Component Architecture

### Component Hierarchy

```
App
├── Header
│   ├── Logo/Branding
│   ├── Search Input (with debounce)
│   ├── Language Toggle
│   └── Cart Icon
├── Sidebar (Mobile)
│   ├── Navigation Links
│   └── Menu Items
├── Main Content (Routes)
│   ├── Home Page
│   │   ├── Hero Banner
│   │   ├── Categories Grid
│   │   ├── SearchAndFilter
│   │   └── Product Grid/List
│   ├── Product Details
│   │   ├── Image Gallery
│   │   ├── Product Info
│   │   ├── Price Display
│   │   └── Add to Cart
│   └── Cart Page
│       ├── Cart Items List
│       ├── Quantity Controls
│       └── Order Summary
└── Footer
    ├── Quick Links
    ├── Policies
    └── Contact Info
```

### Component Reusability

All components follow the **composition pattern**:
- **ProductCard**: Used in Home and can be used in wishlist, recommendations
- **Header**: Global navigation
- **SearchAndFilter**: Centralized filtering logic
- **Footer**: Global footer

## API Integration Layer

### Service Pattern

```
Component
    ↓
useSelector (Redux)
    ↓
Dispatch Action (with Thunk)
    ↓
productService.getProducts()
    ↓
Axios HTTP Call
    ↓
Backend API
```

### Benefits
- Easy mock → real API swap
- Centralized error handling
- Consistent request/response format
- Type-safe with TypeScript

## Routing Strategy

```
/              → Home (Product Listing)
/product/:id   → Product Details
/cart          → Shopping Cart
/categories    → Categories (currently Home)
(Future)
/orders        → User Orders
/account       → User Account
/checkout      → Checkout Flow
```

## Localization Strategy

### File Structure
```
locales/
├── en.json (English - LTR)
├── ta.json (Tamil - RTL)
└── i18n.ts (Configuration)
```

### Implementation
- i18next handles language switching
- Direction automatically set based on language
- localStorage persists language choice
- Translations organized by feature (common, header, product, etc.)

### Adding New Language
1. Create `xx.json` file
2. Add to `i18n.ts` resources
3. Add language toggle option

## Responsive Design Approach

### Mobile-First Strategy
```css
/* Mobile (base) */
.grid { grid-template-columns: 1 }

/* Tablet (md) */
@media (md) { grid-template-columns: 2 }

/* Desktop (lg) */
@media (lg) { grid-template-columns: 4 }
```

### Breakpoints (TailwindCSS)
- `sm`: 640px (small phones)
- `md`: 768px (tablets)
- `lg`: 1024px (desktops)
- `xl`: 1280px (large desktops)

## Performance Optimizations

### 1. Debounced Search
```typescript
const [value, setValue] = useDebounce(handleSearch, 300);
```
Prevents excessive API calls while typing.

### 2. Lazy Loading (Future)
```typescript
const isVisible = useIntersectionObserver(ref);
```
Load products only when visible.

### 3. Code Splitting
React Router enables automatic route-based code splitting.

### 4. Image Optimization
- Use Unsplash CDN with sizing params
- Implement Progressive Image Loading (future)

## Error Handling

### Frontend
- Try-catch in components
- Redux error state
- User-friendly error messages
- Fallback UI for errors

### Backend
- Express error middleware
- Standardized error response
- HTTP status codes
- Error logging

## Security Considerations

### Current Implementation
- CORS enabled for development
- Environment variables for sensitive data
- No authentication yet

### Future Enhancements
- JWT authentication
- Input validation & sanitization
- Rate limiting
- HTTPS enforcement
- Secure cookie handling

## Testing Strategy (Future)

### Planned Testing
- **Unit Tests**: Jest for utilities, reducers
- **Component Tests**: React Testing Library
- **Integration Tests**: API + Redux
- **E2E Tests**: Cypress/Playwright

## Scalability Considerations

### Current Design Allows Easy Scaling To:

1. **Real Database**
   - Replace mockData with DB queries
   - Add database migrations

2. **Authentication**
   - Add JWT middleware
   - User preference persistence

3. **Payment Integration**
   - Add payment service integration
   - Order management

4. **Microservices**
   - Separate backend services (Products, Orders, Users)
   - API Gateway pattern

## Performance Metrics

### Target Metrics
- First Contentful Paint (FCP): < 1.5s
- Largest Contentful Paint (LCP): < 2.5s
- Cumulative Layout Shift (CLS): < 0.1
- Time to Interactive (TTI): < 3.5s

### Current Optimizations
- TailwindCSS purging unused styles
- Code splitting with React Router
- Debounced search input
- Efficient Redux selectors

## Development Workflow

### Local Development
```bash
# Terminal 1: Backend
npm run dev

# Terminal 2: Frontend
npm run dev
```

### Build for Production
```bash
# Frontend
npm run build  # Creates optimized dist/

# Backend
npm run build  # Compiles TS to JS
npm start      # Runs compiled JS
```

## Deployment Architecture

### Frontend Deployment (Vercel/Netlify)
- Automatic builds on push
- Environment variables configured
- Redirect all routes to index.html

### Backend Deployment (Heroku/Railway)
- Build via `npm run build`
- Start via `npm start`
- Environment variables configured
- Port read from environment

## Future Improvements

### Short Term
- [ ] Add authentication (JWT)
- [ ] Integrate real database (MongoDB/PostgreSQL)
- [ ] Add unit tests
- [ ] Implement error boundaries

### Medium Term
- [ ] Payment gateway (Razorpay/Stripe)
- [ ] Order management
- [ ] User dashboard
- [ ] Admin panel

### Long Term
- [ ] Real-time notifications (WebSocket)
- [ ] ML-based recommendations
- [ ] Delivery tracking
- [ ] Advanced analytics

## Key Files & Their Purpose

| File | Purpose |
|------|---------|
| `store/index.ts` | Redux store configuration |
| `hooks/useCustom.ts` | Reusable custom hooks |
| `services/productService.ts` | API integration layer |
| `locales/i18n.ts` | i18n setup |
| `components/Header.tsx` | Main navigation |
| `pages/Home.tsx` | Product listing |
| `backend/src/server.ts` | Express app setup |
| `backend/src/data/mockData.ts` | Mock database |

## Contributing Guidelines

When adding new features:
1. Follow the existing component structure
2. Add TypeScript types
3. Update Redux store if needed
4. Add i18n translations
5. Test responsive design
6. Update this architecture doc if applicable

---

**Document Version**: 1.0  
**Last Updated**: December 2025  
**Maintained By**: Uravugal Team
