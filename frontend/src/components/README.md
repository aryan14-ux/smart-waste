# SmartWaste - Component Structure

## New Organized Structure

This project has been refactored into a modular component-based architecture for better maintainability and code organization.

### Components Directory (`/src/components/`)

1. **Navbar.jsx** - Navigation bar with responsive design
2. **HeroSection.jsx** - Landing/home hero section
3. **ScannerSection.jsx** - Main AI waste scanner interface
4. **BinsSection.jsx** - Waste category bins display
5. **AnalyticsSection.jsx** - Analytics and insights dashboard
6. **TipsSection.jsx** - Waste sorting tips and guides
7. **HistorySection.jsx** - Scan history and records table
8. **Footer.jsx** - Footer component
9. **SectionHeader.jsx** - Reusable section header component

### Utility Files (`/src/`)

1. **constants.js** - All static data (CATEGORIES, SCAN_ITEMS, HISTORY, TIPS, API_BASE)
2. **helpers.js** - Utility functions (getTimeAgo, catStyle, compressImage)
3. **styles.js** - Global styles and animations

### Main Files

- **SmartWaste.jsx** - Main app component (now cleaner, just imports and renders components)
- **main.jsx** - Entry point
- **App.jsx** - App wrapper

## Benefits

✅ **Better Organization** - Each component in its own file
✅ **Easier to Understand** - Clear file naming and structure
✅ **Easier to Maintain** - Update one component without affecting others
✅ **Better Reusability** - Components can be easily imported elsewhere
✅ **Cleaner Code** - Less inline JSX, more readable
✅ **Team Collaboration** - Different developers can work on different components

## Quick Reference

### Import Constants
```javascript
import { CATEGORIES, SCAN_ITEMS, HISTORY, TIPS, API_BASE } from "./constants";
```

### Import Helpers
```javascript
import { getTimeAgo, catStyle, compressImage } from "./helpers";
```

### Import Components
```javascript
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
// ... etc
```

### Global Styles
```javascript
import { globalStyles } from "./styles";
```
