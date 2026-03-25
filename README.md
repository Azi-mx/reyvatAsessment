# E-Commerce Application - React + Redux Toolkit

A modern e-commerce application built with React 18, Redux Toolkit, and TypeScript for a technical interview assessment.

## Features

- **Authentication**: JWT-based login with protected routes
- **Product Catalog**: Browse products with category filtering and pagination
- **Shopping Cart**: Add/remove items with persistent storage
- **Checkout**: Complete order flow with cart management
- **Performance Optimized**: Code splitting, lazy loading, memoization

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **State Management**: Redux Toolkit + redux-persist
- **Routing**: React Router v6
- **Forms**: react-hook-form + Zod validation
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Project Structure

```
src/
├── app/                  # Redux store + persist config
├── features/
│   ├── auth/             # authSlice + Login page + useAuth hook
│   ├── products/         # productsSlice + Home page + ProductCard + useProducts hook
│   └── cart/             # cartSlice + Checkout page + CartItem + useCart hook
├── components/           # Navbar, ProtectedRoute, Loader, ErrorBoundary
├── routes/               # Route config (lazy loaded)
├── services/             # Axios instance + interceptors
├── utils/                # constants, helpers
└── types/                # TypeScript interfaces
```

## Installation

1. **Install dependencies**:

```bash
npm install
```

2. **Start development server**:

```bash
npm run dev
```

3. **Build for production**:

```bash
npm run build
```

## Key Implementation Details

### Redux Architecture

- **createSlice** for all state management
- **createAsyncThunk** for API calls
- **createSelector** for memoized derived state
- **redux-persist** for cart persistence

### Performance Patterns

- **React.lazy()** + Suspense for code splitting
- **React.memo** on ProductCard and CartItem
- **useCallback** for stable function references
- **useTransition** for non-blocking category filters
- **Image lazy loading** with fixed dimensions

### Custom Hooks

- `useAuth()` - Wraps auth state and actions
- `useProducts()` - Wraps products state and actions
- `useCart()` - Wraps cart state with memoized selectors

### API Integration

- Single Axios instance with base URL
- Request interceptor for JWT Bearer token
- Response interceptor for 401 auto-logout
- DummyJSON API endpoints

## API Endpoints

- **Login**: `POST https://dummyjson.com/auth/login`
- **Products**: `GET https://dummyjson.com/products?limit=10&skip=0`
- **Categories**: `GET https://dummyjson.com/products/categories`
- **Filter**: `GET https://dummyjson.com/products/category/:name`

## Pages

1. **Login** (`/login`) - Form validation with error handling
2. **Home** (`/`) - Product grid with filters and pagination
3. **Checkout** (`/checkout`) - Protected route with cart summary

## Protected Routes

Checkout page requires authentication. Unauthenticated users are redirected to login.

## State Persistence

Cart items persist to localStorage via redux-persist, surviving page refreshes.

## UI/UX Features

- Responsive design
- Loading states for async operations
- Error boundaries for error handling
- Empty states for cart and products
- Success messages for order placement
- Live cart badge count in navbar

## Code Standards

- No business logic in JSX
- Async state uses `idle|loading|succeeded|failed` pattern
- All slices co-located with features
- Custom hooks wrap all Redux logic
- Self-documenting code with minimal comments

## Testing

- Test coverage can be added using Jest/Vitest and React Testing Library

## Build & Deploy

```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```
