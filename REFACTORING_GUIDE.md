# Component Refactoring Guide

## ✅ What's Already Done

### New Files Created:
- ✓ `src/constants.js` - All static data (CATEGORIES, SCAN_ITEMS, HISTORY, TIPS, API_BASE)
- ✓ `src/helpers.js` - Utility functions (getTimeAgo, catStyle, compressImage)
- ✓ `src/styles.js` - Global styles and animations
- ✓ `src/components/Navbar.jsx` - Navigation component
- ✓ `src/components/SectionHeader.jsx` - Reusable section header
- ✓ `src/components/README.md` - Component structure documentation

### Folder Structure:
```
frontend/src/
├── components/
│   ├── Navbar.jsx
│   ├── SectionHeader.jsx
│   ├── HeroSection.jsx (TODO)
│   ├── ScannerSection.jsx (TODO)
│   ├── BinsSection.jsx (TODO)
│   ├── AnalyticsSection.jsx (TODO)
│   ├── TipsSection.jsx (TODO)
│   ├── HistorySection.jsx (TODO)
│   ├── Footer.jsx (TODO)
│   └── README.md
├── constants.js ✓
├── helpers.js ✓
├── styles.js ✓
├── SmartWaste.jsx (original - still has all components)
├── SmartWaste.refactored.jsx (reference - shows import structure)
├── main.jsx
└── App.jsx
```

## 📝 Steps to Complete the Refactoring

### Step 1: Backup Original File
```bash
cp src/SmartWaste.jsx src/SmartWaste.backup.jsx
```

### Step 2: Extract Components Manually

Each component needs to be extracted from `SmartWaste.jsx` and placed in its own file in the `components/` directory.

The large components can be extracted by finding:
- `function ComponentName() { ... }`

And creating files like:

#### For each component:
1. Copy the entire function
2. Add import statements at the top
3. Add export statement at the bottom
4. Create new file in `src/components/`

### Components to Extract:

#### `components/HeroSection.jsx`
- Import: `{ useState } from "react"`
- Import: `{ catStyle } from "../helpers"`
- Import: `SectionHeader from "./SectionHeader"`

#### `components/ScannerSection.jsx`
- Import: `{ useState } from "react"`
- Import: `{ SCAN_ITEMS, API_BASE } from "../constants"`
- Import: `{ catStyle } from "../helpers"`
- Import: `SectionHeader from "./SectionHeader"`

#### `components/BinsSection.jsx`
- Import: `{ useState } from "react"`
- Import: `{ CATEGORIES } from "../constants"`
- Import: `SectionHeader from "./SectionHeader"`

#### `components/AnalyticsSection.jsx`
- Import: `{ CATEGORIES } from "../constants"`
- Import: `SectionHeader from "./SectionHeader"`

#### `components/TipsSection.jsx`
- Import: `{ TIPS } from "../constants"`
- Import: `SectionHeader from "./SectionHeader"`

#### `components/HistorySection.jsx`
- Import: `{ useState, useEffect } from "react"`
- Import: `{ HISTORY, API_BASE } from "../constants"`
- Import: `{ getTimeAgo, catStyle } from "../helpers"`
- Import: `SectionHeader from "./SectionHeader"`

#### `components/Footer.jsx`
- No external imports needed for this simple component

### Step 3: Update SmartWaste.jsx

Replace the current file with:

```javascript
import { useState } from "react";
import MapView from "./MapView";
import { globalStyles } from "./styles";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ScannerSection from "./components/ScannerSection";
import BinsSection from "./components/BinsSection";
import AnalyticsSection from "./components/AnalyticsSection";
import TipsSection from "./components/TipsSection";
import HistorySection from "./components/HistorySection";
import Footer from "./components/Footer";

function SmartWaste() {
  const [active, setActive] = useState("Home");

  return (
    <>
      <style>{globalStyles}</style>
      <Navbar active={active} setActive={setActive} />
      
      {active === "Home" && <HeroSection setActive={setActive} />}
      {active === "Scanner" && <ScannerSection />}
      {active === "Bins" && <BinsSection />}
      {active === "Map" && <MapView />}
      {active === "Analytics" && <AnalyticsSection />}
      {active === "Tips" && <TipsSection />}
      {active === "History" && <HistorySection />}
      
      <Footer />
    </>
  );
}

export default SmartWaste;
```

## 🎯 Benefits After Refactoring

✅ **Cleaner Code** - Each file has ~150-300 lines instead of 1000+ lines
✅ **Better Organization** - Easy to find specific components
✅ **Easier Debugging** - Issues in one component don't affect others
✅ **Reusability** - Components can be imported in other files
✅ **Team-Friendly** - Multiple developers can work on different components
✅ **Maintenance** - Updates to one component are isolated
✅ **Testing** - Each component can be tested independently

## 📋 Checklist

- [ ] Backup original SmartWaste.jsx
- [ ] Create HeroSection.jsx
- [ ] Create ScannerSection.jsx
- [ ] Create BinsSection.jsx
- [ ] Create AnalyticsSection.jsx
- [ ] Create TipsSection.jsx
- [ ] Create HistorySection.jsx
- [ ] Create Footer.jsx
- [ ] Update main SmartWaste.jsx with imports
- [ ] Test all components render correctly
- [ ] Remove SmartWaste.backup.jsx
- [ ] Delete old SmartWaste.jsx lines not needed

## 🚀 Running After Refactoring

Simply run:
```bash
cd frontend
npm run dev
```

All imports will work seamlessly!
