# 🌐 GlobeScope — Travel & Tourism Explorer

A premium React-based dashboard to **explore countries worldwide** with real-time weather data, interactive analytics, and curated travel insights.

> **Domain**: Travel & Tourism  
> **APIs**: REST Countries API, OpenWeatherMap API, Unsplash API  
> **Live Demo**: _[Add your Vercel URL here after deployment]_

---

## ✨ Features

### Core Features
- 🌍 **Explore 250+ Countries** — Browse, search, and discover countries from all regions
- 🔍 **Search + Filter + Sort** — Debounced search by name/capital, filter by region, sort by name/population/area
- ❤️ **Favorites (CRUD)** — Save, view, and remove favorite countries (persisted in localStorage)
- 📊 **Analytics Dashboard** — Interactive charts (population rankings, region distribution) powered by Recharts
- 🌤️ **Live Weather** — Real-time weather data for each country's capital city
- 🖼️ **Unsplash Hero Images** — Beautiful landscape photography for country detail pages

### Advanced Features
- 🌙 **Dark Mode Toggle** — System-preference-aware with smooth CSS transitions
- 📄 **Pagination** — Smart page navigation with ellipsis for large datasets
- ⚡ **Debounced API Calls** — 400ms debounce on search input to prevent excessive requests
- 💥 **Error Boundary** — Graceful error handling with retry functionality
- 🚀 **Lazy Loading** — Route-level code splitting with `React.lazy` and `Suspense`
- 🧠 **Performance Optimization** — `useMemo`, `useCallback`, `React.memo` throughout

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** (Vite) | UI Framework |
| **Redux Toolkit** | State Management |
| **React Router v7** | Client-side Routing |
| **Axios** | HTTP Client / API Integration |
| **Recharts** | Data Visualization |
| **CSS Modules** | Scoped Component Styling |
| **React Error Boundary** | Error Handling |
| **Vercel** | Deployment |

---

## 📁 Project Structure

```
src/
├── api/                  # API service layer (Axios)
│   ├── countries.js      # REST Countries API
│   ├── weather.js        # OpenWeatherMap API
│   └── unsplash.js       # Unsplash API
├── components/           # Reusable UI components
│   ├── CountryCard/
│   ├── EmptyState/
│   ├── ErrorFallback/
│   ├── LoadingSpinner/
│   ├── Navbar/
│   ├── Pagination/
│   ├── SearchBar/
│   └── WeatherCard/
├── hooks/                # Custom React hooks
│   └── useDebounce.js
├── pages/                # Route pages (lazy loaded)
│   ├── DashboardPage/
│   ├── DetailsPage/
│   ├── ExplorePage/
│   ├── FavoritesPage/
│   └── NotFoundPage/
├── store/                # Redux Toolkit store
│   ├── index.js
│   └── countriesSlice.js
├── utils/                # Utility functions
│   └── formatters.js
├── App.jsx               # Router + Layout
├── main.jsx              # Entry point (Redux + Router providers)
└── index.css             # Global design system
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd web-dev-capstone

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env and add your API keys
```

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key_here
VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key_here
```

- **OpenWeatherMap**: Get a free key at [openweathermap.org/api](https://openweathermap.org/api)
- **Unsplash**: Get a free key at [unsplash.com/developers](https://unsplash.com/developers)

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm run preview  # Preview production build locally
```

---

## 🌐 Deployment (Vercel)

### Option 1: Via Vercel Dashboard (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repository
4. In **Environment Variables**, add:
   - `VITE_OPENWEATHER_API_KEY` = your key
   - `VITE_UNSPLASH_ACCESS_KEY` = your key
5. Click **Deploy**

### Option 2: Via Vercel CLI

```bash
npm i -g vercel
vercel login
vercel --prod
```

The `vercel.json` in this project already configures SPA rewrites for React Router.

---

## 📄 API References

| API | Documentation | Usage |
|---|---|---|
| REST Countries v3.1 | [restcountries.com](https://restcountries.com) | Country data (free, no key needed) |
| OpenWeatherMap | [openweathermap.org/api](https://openweathermap.org/api) | Weather data (free tier: 60 calls/min) |
| Unsplash | [unsplash.com/developers](https://unsplash.com/developers) | Landscape photos (free: 50 req/hr) |

---

## 📝 License

This project is for educational purposes (Capstone Project).
