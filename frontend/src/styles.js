// ─── GLOBAL STYLES AND ANIMATIONS ─────────────────────────────────────────────

export const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@300;400;500&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --bg: #f0f7f0;
    --surface: #ffffff;
    --surface2: #e8f5e8;
    --border: #d4e8d4;
    --green: #16a34a;
    --green-light: #22c55e;
    --green-pale: #dcfce7;
    --blue: #0284c7;
    --blue-pale: #e0f2fe;
    --orange: #ea580c;
    --orange-pale: #fff7ed;
    --purple: #7c3aed;
    --purple-pale: #f3e8ff;
    --text: #0f1f0f;
    --text2: #3d5a3d;
    --muted: #6b8f6b;
    --shadow: 0 4px 24px rgba(22,163,74,0.08);
    --shadow-lg: 0 16px 48px rgba(22,163,74,0.12);
  }

  body { font-family: 'Outfit', sans-serif; background: var(--bg); color: var(--text); }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.8)} }
  @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
  @keyframes scanner {
    0% { top: 0; }
    50% { top: calc(100% - 3px); }
    100% { top: 0; }
  }
  @keyframes fillBar {
    from { width: 0; }
  }
  @keyframes countUp {
    from { opacity: 0; transform: scale(0.8); }
    to { opacity: 1; transform: scale(1); }
  }

  /* ─── MOBILE RESPONSIVE ─────────────────────────────────────────────────────── */
  @media (max-width: 768px) {
    body { font-size: 14px; }
    
    /* Navbar - Stack on mobile */
    nav { padding: 0 12px !important; }
    nav > div { padding: 0 8px; height: 56px; }
    .logo-text { display: none !important; }
    .nav-buttons { gap: 2px !important; flex: 1; }
    .nav-buttons button { padding: 5px 8px !important; font-size: 11px !important; }
    .nav-status { display: none !important; }
    
    /* Hero Section */
    section { padding: 40px 0 30px !important; }
    section > div { padding: 0 16px !important; max-width: 100% !important; }
    
    h1 { font-size: clamp(28px, 8vw, 40px) !important; letter-spacing: -1px !important; }
    p { font-size: 14px !important; line-height: 1.6 !important; }
    
    /* Hero Grid - Single column */
    .hero-grid { grid-template-columns: 1fr !important; gap: 30px !important; }
    
    /* Stats Grid - 2 columns */
    .stats-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 12px !important; }
    .stats-grid > div { padding: 16px 12px !important; font-size: 24px !important; }
    .stats-grid > div > div:last-child { font-size: 11px !important; }
    
    /* Buttons */
    button { padding: 12px 20px !important; font-size: 13px !important; min-height: 44px; }
    .button-group { flex-direction: column !important; gap: 10px !important; }
    
    /* Cards - Single column */
    .card-grid, .category-grid { 
      grid-template-columns: 1fr !important; 
      gap: 16px !important; 
    }
    
    /* Two-column layouts */
    .two-column { grid-template-columns: 1fr !important; gap: 24px !important; }
    
    /* Three-column grids */
    .three-column { grid-template-columns: 1fr !important; }
    
    /* Section titles */
    .section-header h2 { font-size: 24px !important; }
    .section-header p { font-size: 13px !important; }
    
    /* Spacing */
    .spacing-lg { margin-bottom: 20px !important; }
    .spacing-md { margin-bottom: 12px !important; }
    
    /* Modals and overlays */
    .modal { max-width: 95vw !important; }
    
    /* Badge adjustments */
    .badge { padding: 4px 12px !important; font-size: 11px !important; }
  }

  @media (max-width: 480px) {
    h1 { font-size: clamp(22px, 7vw, 32px) !important; }
    p { font-size: 13px !important; }
    
    section { padding: 30px 0 20px !important; }
    section > div { padding: 0 12px !important; }
    
    /* Very small buttons */
    button { padding: 10px 16px !important; font-size: 12px !important; }
    
    /* Single column for stats */
    .stats-grid { grid-template-columns: 1fr !important; }
    
    /* Smaller fonts */
    .nav-buttons button { font-size: 10px !important; padding: 4px 6px !important; }
    
    .modal { max-width: 98vw !important; }
  }

  /* Touch-friendly adjustments */
  @media (hover: none) {
    button { 
      padding: 12px 18px !important;
      min-height: 48px !important;
      min-width: 48px !important;
    }
    button:active { opacity: 0.9; }
  }
`;
