// ─── WASTE CATEGORIES ─────────────────────────────────────────────────────────
export const CATEGORIES = [
  {
    id: "organic",
    name: "Organic",
    emoji: "🌿",
    color: "#16a34a",
    pale: "#dcfce7",
    border: "#bbf7d0",
    fill: 68,
    count: 4820,
    items: ["Food scraps", "Fruit peels", "Vegetable waste", "Coffee grounds", "Eggshells", "Yard clippings"],
    desc: "Biodegradable food and plant material composted into nutrient-rich soil.",
    tip: "Compost within 48 hours to prevent odors."
  },
  {
    id: "recyclable",
    name: "Recyclable",
    emoji: "♻️",
    color: "#0284c7",
    pale: "#e0f2fe",
    border: "#bae6fd",
    fill: 45,
    count: 5103,
    items: ["Plastic bottles", "Cardboard", "Glass jars", "Aluminum cans", "Newspapers", "Metal tins"],
    desc: "Clean, dry materials that can be processed into new products.",
    tip: "Rinse containers before placing in recycling."
  },
  {
    id: "hazardous",
    name: "Hazardous",
    emoji: "⚠️",
    color: "#ea580c",
    pale: "#fff7ed",
    border: "#fed7aa",
    fill: 22,
    count: 1204,
    items: ["Batteries", "Paint cans", "Chemicals", "E-waste", "Medications", "Fluorescent bulbs"],
    desc: "Materials requiring special handling to prevent environmental damage.",
    tip: "Never mix hazardous waste with regular trash."
  },
  {
    id: "general",
    name: "General",
    emoji: "🗑️",
    color: "#7c3aed",
    pale: "#f3e8ff",
    border: "#ddd6fe",
    fill: 81,
    count: 1720,
    items: ["Tissue paper", "Plastic bags", "Chip packets", "Broken ceramics", "Rubber items", "Foam cups"],
    desc: "Non-recyclable waste that goes to landfill. Minimize this bin.",
    tip: "Try to reduce general waste by choosing recyclable alternatives."
  }
];

// ─── QUICK SCAN ITEMS ─────────────────────────────────────────────────────────
export const SCAN_ITEMS = [
  { name: "Banana Peel", cat: "organic", emoji: "🍌", sub: "Food Waste", conf: 97 },
  { name: "Plastic Bottle", cat: "recyclable", emoji: "🥤", sub: "PET Plastic", conf: 99 },
  { name: "AA Battery", cat: "hazardous", emoji: "🔋", sub: "E-Waste", conf: 95 },
  { name: "Coffee Cup", cat: "general", emoji: "☕", sub: "Non-recyclable", conf: 89 },
  { name: "Cardboard Box", cat: "recyclable", emoji: "📦", sub: "Paper/Cardboard", conf: 98 },
  { name: "Paint Can", cat: "hazardous", emoji: "🎨", sub: "Household Hazard", conf: 97 },
  { name: "Apple Core", cat: "organic", emoji: "🍎", sub: "Food Waste", conf: 99 },
  { name: "Glass Jar", cat: "recyclable", emoji: "🫙", sub: "Glass", conf: 96 },
  { name: "Plastic Bag", cat: "general", emoji: "🛍️", sub: "Soft Plastic", conf: 91 },
];

// ─── SCAN HISTORY ─────────────────────────────────────────────────────────────
export const HISTORY = [
  { item: "Pizza Box", emoji: "🍕", cat: "organic", sub: "Food-contaminated", conf: 91, time: "2m ago" },
  { item: "Newspaper", emoji: "📰", cat: "recyclable", sub: "Paper", conf: 99, time: "5m ago" },
  { item: "Medicine Bottle", emoji: "💊", cat: "hazardous", sub: "Pharmaceutical", conf: 88, time: "12m ago" },
  { item: "Shampoo Bottle", emoji: "🧴", cat: "recyclable", sub: "HDPE Plastic", conf: 96, time: "18m ago" },
  { item: "Tissue Paper", emoji: "🧻", cat: "general", sub: "Non-recyclable", conf: 94, time: "31m ago" },
  { item: "Eggshell", emoji: "🥚", cat: "organic", sub: "Food Waste", conf: 99, time: "45m ago" },
];

// ─── WASTE SORTING TIPS ────────────────────────────────────────────────────────
export const TIPS = [
  { icon: "💡", title: "Rinse Before Recycling", desc: "Food residue contaminates entire batches. A quick rinse can save thousands of recyclables." },
  { icon: "🏷️", title: "Check the Number", desc: "Look for the resin code (1–7) on plastics. #1 and #2 are most widely accepted." },
  { icon: "🔋", title: "Battery Drop-offs", desc: "Most electronics stores accept used batteries for safe disposal. Never bin them." },
  { icon: "🌱", title: "Compost at Home", desc: "A small countertop bin can handle daily food scraps, reducing landfill waste by 30%." },
];

// ─── API CONFIGURATION ─────────────────────────────────────────────────────────
export const API_BASE = "http://localhost:5000/api/waste";
