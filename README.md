# PnF Chart Viewer

A Point & Figure chart viewer for stocks with source tracking, filtering, and local storage persistence.

---

## Quick Start

### **Run in 2 Steps:**

```bash
# Step 1: Prepare the data
python combine_stocks.py

# Step 2: Build standalone viewer
python build_viewer.py

# Step 3: Open viewer_standalone.html in your browser
# Double-click viewer_standalone.html
```

That's it! The charts will load from StockCharts.com automatically.

---

## **Important: Which File to Use?**

### **viewer_standalone.html** ✅ RECOMMENDED
- Works when opened directly (file:// protocol)
- No CORS issues
- All stock data embedded
- Just double-click to open

### **viewer.html** ⚠️ Requires Web Server
- Needs web server (http:// protocol)
- Gets CORS errors when opened directly
- Loads data from CSV files
- Use only if running a local server

---

## Full Workflow (First Time Setup)

```bash
# Step 1: Remove duplicates from allStocks.csv (one-time setup)
python filter_stocks.py

# Step 2: Combine all stocks with source info
python combine_stocks.py

# Step 3: Build standalone viewer (no CORS issues)
python build_viewer.py

# Step 4: Verify everything is working
python test_setup.py

# Step 5: Open viewer in browser
# Double-click viewer_standalone.html

# Step 6 (Optional): Download images for offline viewing
python download_charts.py
```

---

## Files Overview

### **Data Files** (in `data/` folder)
- `snp500.csv` - S&P 500 stocks (490 symbols)
- `dow.csv` - Dow Jones stocks (30 symbols)
- `nsd100.csv` - NASDAQ 100 stocks (101 symbols)
- `russle.csv` - Russell 2000 stocks (1,976 symbols)
- `allStocks.csv` - Other stocks (4,849 symbols, duplicates removed)
- `combined_stocks.csv` - **Generated file** with all stocks + source info

---

## Python Scripts

### **1. combine_stocks.py** ✅

**Purpose:** Combines all 5 CSV files with source tracking

**Input:**
- `data/snp500.csv`
- `data/dow.csv`
- `data/nsd100.csv`
- `data/russle.csv`
- `data/allStocks.csv`

**Output:** `data/combined_stocks.csv` (format: symbol,source)

**Usage:**
```bash
python combine_stocks.py
```

**Result:**
```
Reading symbols from all files...

SNP500          (snp500.csv          ):   490 symbols
DOW             (dow.csv             ):    30 symbols
NASDAQ100       (nsd100.csv          ):   101 symbols
RUSSELL2000     (russle.csv          ):  1976 symbols
OTHER           (allStocks.csv       ):  4849 symbols

============================================================
Total stocks collected: 7446
✓ Created data\combined_stocks.csv
```

---

### **2. filter_stocks.py** ✅

**Purpose:** Removes duplicates from allStocks.csv that exist in the 4 index files

**Input:** All 5 CSV files

**Output:** Updated `data/allStocks.csv` with unique symbols only

**Usage:**
```bash
python filter_stocks.py
```

**What it does:**
- Reads symbols from snp500.csv, dow.csv, nsd100.csv, russle.csv
- Removes those symbols from allStocks.csv
- Keeps only unique symbols in allStocks.csv

**Result:**
```
Reading symbols from index files...
  snp500.csv: 490 symbols
  dow.csv: 30 symbols
  nsd100.csv: 101 symbols
  russle.csv: 1976 symbols

Total unique symbols to remove: 2486

Filtered symbols: 4849
Removed: 2472

✓ Updated data\allStocks.csv
```

---

### **3. download_charts.py** ✅

**Purpose:** Downloads PnF chart images from StockCharts.com

**Input:** `data/combined_stocks.csv`

**Usage:**
```bash
python download_charts.py
```

**Options:**
```
Select which stocks to download:

  1. SNP500           (490 stocks)
  2. DOW              (30 stocks)
  3. NASDAQ100        (101 stocks)
  4. RUSSELL2000      (1,976 stocks)
  5. OTHER            (4,849 stocks)
  6. All stocks       (7,446 stocks)
  7. Custom CSV file

Enter choice: _
```

**Output:** PNG images saved to `images/` folder

**Features:**
- Downloads by source category
- Custom CSV file option
- Progress tracking
- Error handling
- Rate limiting (0.3s delay between downloads)

---

### **4. build_viewer.py** ✅

**Purpose:** Build standalone HTML viewer with embedded stock data (no CORS issues)

**Input:** `data/combined_stocks.csv`, `viewer.html`

**Output:** `viewer_standalone.html` with embedded data

**Usage:**
```bash
python build_viewer.py
```

**What it does:**
- Reads stocks from combined_stocks.csv
- Embeds stock data directly into HTML
- Creates viewer_standalone.html (works with file:// protocol)
- No web server needed

**Result:**
```
============================================================
Building standalone viewer with embedded data
============================================================

✓ Replaced loadStocksFromCSV with embedded data

✓ Created viewer_standalone.html
  Embedded 7446 stocks
  File size: 320,959 bytes

✅ Build complete!
```

---

### **5. test_setup.py** ✅

**Purpose:** Verify all components are working correctly

**Usage:**
```bash
python test_setup.py
```

**Tests:**
- ✓ CSV files exist and are readable
- ✓ combined_stocks.csv has correct format
- ✓ viewer.html has all required features
- ✓ Python scripts are present

**Output:**
```
============================================================
PnF Chart Viewer - Setup Test
============================================================

Testing CSV files...
  ✓ data/snp500.csv - 491 rows
  ✓ data/dow.csv - 31 rows
  ✓ data/nsd100.csv - 102 rows
  ✓ data/russle.csv - 1978 rows
  ✓ data/allStocks.csv - 4849 rows

Testing combined_stocks.csv...
  ✓ 7446 stocks loaded
  ✓ Sources found: DOW, NASDAQ100, OTHER, RUSSELL2000, SNP500

✅ All tests passed! Setup is complete.
```

---

## Web Viewer (viewer.html)

### **Features**

#### **Dynamic Data Loading**
- Loads stocks from `data/combined_stocks.csv`
- No hardcoded symbols - fully dynamic

#### **Source Tracking**
- Each stock shows its origin with colored badge:
  - **SNP500** - Red (#ff6b6b)
  - **DOW** - Teal (#4ecdc4)
  - **NASDAQ100** - Light Green (#95e1d3)
  - **RUSSELL2000** - Yellow (#f9ca24)
  - **OTHER** - Gray (#747d8c)

#### **Filtering Options**
- **By Source:** Check/uncheck SNP500, DOW, NASDAQ100, RUSSELL2000, OTHER
- **By Status:** Show All / Checked Only / Unchecked Only
- **Quick Actions:** Select All / Clear All source filters

#### **Layout Options**
- Click buttons 1-6 to change column layout
- Responsive grid system
- Optimized for any screen size

#### **Stock Tracking**
- Checkbox on each chart to mark as reviewed
- Persists across browser sessions (localStorage)
- Shows count: "visible / total (X checked)"

#### **External Links**
- **Yahoo Finance** button on each chart
- Opens stock data in new tab
- Format: `https://finance.yahoo.com/quote/{SYMBOL}/`

#### **Performance**
- Lazy loading with IntersectionObserver
- Images load only when visible (500px buffer)
- Handles 7,446+ stocks efficiently

#### **UI Features**
- Scroll to top button (appears after 500px)
- Dark theme (easy on the eyes)
- Loading indicators
- Error handling for failed images

---

## Using the Viewer

### **Opening the Viewer**
1. Double-click `viewer_standalone.html` OR
2. Right-click `viewer_standalone.html` → Open with → Your browser

**Note:** Use `viewer_standalone.html`, NOT `viewer.html` to avoid CORS errors.

### **Filter by Source**
Check/uncheck the source badges at the top:
- ✓ SNP500 (red badge)
- ✓ DOW (teal badge)
- ✓ NASDAQ100 (green badge)
- ✓ RUSSELL2000 (yellow badge)
- ✓ OTHER (gray badge)

Use **Select All** or **Clear** buttons for quick filtering.

### **Change Layout**
Click number buttons **1-6** to change columns per row:
- **1** = Single column (detailed view)
- **2** = Two columns
- **3** = Three columns
- **4** = Four columns
- **5** = Five columns
- **6** = Six columns (compact view)

### **Mark Reviewed Stocks**
- Click checkbox on any chart to mark it
- Checked charts have blue border
- Your selections are saved automatically
- Persists across browser sessions

### **Filter by Status**
- **All** - Show all stocks
- **Checked** - Show only marked stocks
- **Unchecked** - Show only unmarked stocks

### **View on Yahoo Finance**
- Click **Yahoo** button on any chart
- Opens stock details in new tab
- See price, news, fundamentals, etc.

### **Keyboard Shortcuts**
- Scroll with mouse wheel
- Use browser zoom (Ctrl + / Ctrl -)

---

## Data Flow

```
Individual CSV Files
    ↓
filter_stocks.py (removes duplicates)
    ↓
combine_stocks.py (merges with source tracking)
    ↓
data/combined_stocks.csv
    ↓
viewer.html (loads and displays)
    ↓
User marks stocks (saved to localStorage)
```

---

## Requirements

### **Python Requirements**
- Python 3.6 or higher
- Standard library only (no pip packages needed)

### **Browser Requirements**
- Modern web browser:
  - Chrome 51+
  - Firefox 55+
  - Edge 15+
  - Safari 12.1+

### **Internet Connection**
- Required for loading charts from StockCharts.com
- Not required if using downloaded images (offline mode)

---

## Troubleshooting

### **"Error loading stocks" in browser**

**Cause 1:** Using `viewer.html` instead of `viewer_standalone.html`

**Fix:**
```bash
# Build standalone version
python build_viewer.py

# Open viewer_standalone.html (NOT viewer.html)
```

**Cause 2:** `combined_stocks.csv` doesn't exist

**Fix:**
```bash
python combine_stocks.py
python build_viewer.py
```
Then refresh the browser (F5 or Ctrl+R)

---

### **CORS Error / Failed to fetch**

**Error message:**
```
Cross origin requests are only supported for protocol schemes: http, https...
Failed to fetch
```

**Cause:** Opening `viewer.html` directly with `file://` protocol

**Fix:**
```bash
# Use standalone version instead
python build_viewer.py

# Open viewer_standalone.html
```

**Alternative:** Run a local web server:
```bash
# Python 3
python -m http.server 8000

# Then open: http://localhost:8000/viewer.html
```

---

### **"combined_stocks.csv not found" in download_charts.py**

**Fix:**
```bash
python combine_stocks.py
```

---

### **Images not loading in browser**

**Possible causes:**
1. No internet connection
2. StockCharts.com is down
3. Browser blocking images

**Check:**
- Open browser console (F12)
- Look for error messages
- Try different browser

---

### **CSV files not found**

**Fix:**
Make sure all CSV files are in the `data/` folder:
- `data/snp500.csv`
- `data/dow.csv`
- `data/nsd100.csv`
- `data/russle.csv`
- `data/allStocks.csv`

---

### **Charts show wrong source badge**

**Fix:**
```bash
# Regenerate combined_stocks.csv
python combine_stocks.py

# Rebuild viewer
python build_viewer.py

# Refresh browser
```

---

### **Download charts getting HTTP 404 errors**

**Error message:**
```
✗ [1/100] AAPL - HTTP Error 404: Not Found
```

**Cause:** Missing User-Agent header (StockCharts blocks requests without it)

**Fix:** Already fixed in `download_charts.py` - the script now includes proper User-Agent header. Just run:
```bash
python download_charts.py
```

If still getting errors, the symbol might not exist on StockCharts.com.

---

### **Checked stocks not saving**

**Causes:**
- Browser in private/incognito mode
- Browser blocking localStorage
- Different browser/profile

**Fix:**
- Use regular browser mode (not incognito)
- Check browser privacy settings
- Use same browser each time

---

## Advanced Usage

### **Using Custom Stock List**

1. Create CSV file with format:
```csv
symbol
AAPL
MSFT
GOOGL
```

2. Run download_charts.py:
```bash
python download_charts.py
```

3. Choose option 7 (Custom CSV file)

4. Enter path to your CSV file

---

### **Offline Mode (Download Images)**

1. Download all images:
```bash
python download_charts.py
# Choose option 6 (All stocks)
```

2. Wait for download to complete (~7,446 images)

3. Modify viewer.html to load from local images:
   - Change `getChartUrl()` function
   - Point to `images/{symbol}.png`

---

### **Export Checked Stocks**

Open browser console (F12) and run:
```javascript
// Get checked symbols
const checked = JSON.parse(localStorage.getItem('pnf-checked-symbols'));
console.log(checked);

// Copy to clipboard
copy(checked.join('\n'));
```

---

## Storage Information

### **Browser localStorage**
- **Key:** `pnf-checked-symbols`
- **Format:** JSON array of symbol strings
- **Example:** `["AAPL","MSFT","GOOGL"]`
- **Size:** ~100KB for 1000 symbols
- **Location:** Browser-specific storage

### **Clear Checked Symbols**
Open browser console (F12) and run:
```javascript
localStorage.removeItem('pnf-checked-symbols');
location.reload();
```

---

## Source Code Structure

```
pnf-viewr26/
│
├── data/
│   ├── snp500.csv           # S&P 500 stocks
│   ├── dow.csv              # Dow Jones stocks
│   ├── nsd100.csv           # NASDAQ 100 stocks
│   ├── russle.csv           # Russell 2000 stocks
│   ├── allStocks.csv        # Other stocks (no duplicates)
│   └── combined_stocks.csv  # Generated: all stocks with source
│
├── images/                  # Downloaded chart images (optional)
│
├── combine_stocks.py        # Merge CSV files with source tracking
├── filter_stocks.py         # Remove duplicates from allStocks.csv
├── download_charts.py       # Download PnF chart images (fixed with User-Agent)
├── build_viewer.py          # Build standalone viewer (no CORS issues)
├── test_setup.py            # Verify setup and test all components
├── test_url.py              # Test chart URL formats
├── viewer.html              # Web-based chart viewer (needs web server)
├── viewer_standalone.html   # Generated: standalone viewer (works anywhere)
└── README.md                # This file
```

---

## Chart URL Format

Charts are loaded from StockCharts.com using this URL pattern:

```
https://stockcharts.com/pnf/chart?c={SYMBOL},PWTA[PA][D][F!3!!]&pnf=y&r={RANDOM}
```

**Parameters:**
- `{SYMBOL}` - Stock symbol (e.g., AAPL)
- `PWTA[PA][D][F!3!!]` - StockCharts PnF settings
- `pnf=y` - Enable Point & Figure chart
- `r={RANDOM}` - Random number for cache busting

**Example:**
```
https://stockcharts.com/pnf/chart?c=AAPL,PWTA[PA][D][F!3!!]&pnf=y&r=5432
```

---

## License

This project is for personal use. Stock data and charts are provided by StockCharts.com.

---

## Support

For issues or questions:
1. Check the Troubleshooting section above
2. Run `python test_setup.py` to verify setup
3. Check browser console (F12) for errors

---

## Version History

**v1.0** - Initial release
- Combined stock viewer with source tracking
- Filter by source and status
- LocalStorage persistence
- Yahoo Finance integration
- 1-6 column layouts
- Lazy loading for performance

---

**Happy Trading! 📈**
# Implementation Plan (Senior Architect + Product) — PnF Viewer → React 19 (TS + Zustand)

## 0) Target Outcomes (what “done” means)
- React 19 + TypeScript + Vite app running with **zero jQuery**.
- Loads CSV from `/public/data` (client fetch) with **provider switch** abstraction.
- Zustand store split to slices (search / stocks / userLists / ui).
- “Local-first” features: followed/likes + import/export JSON/CSV.
- Responsive grid viewer + sidebar shell (even if minimal).

---

## 1) Repo / Folder Layout (keeps legacy safely)
- Keep legacy at root for now:
  - `/legacy-html/*` (move later)
  - `/scripts/*` (python)
- React app:
  - `/src/app/*` (bootstrap, routes, providers)
  - `/src/features/*` (DDD-ish by feature)
  - `/src/shared/*` (ui, utils, types, infra)
- Data:
  - `/public/data/*.csv` (client fetch)
  - optional: `/public/data/manifest.json` (recommended)

### Recommended src skeleton
src/
  app/
    main.tsx
    App.tsx
    router.tsx
  shared/
    types/
    infra/
      providers/
        IDataProvider.ts
        CsvDataProvider.ts
      cache/
        CacheService.ts
      csv/
        parseCsv.ts
    ui/
      components/
  features/
    stocks/
      model/
        stock.types.ts
        stock.mapper.ts
        stock.repository.ts
      store/
        stockSlice.ts
      ui/
        StockCard/
        StockGrid/
    search/
      store/searchSlice.ts
      ui/SearchBar.tsx
    userLists/
      store/userListsSlice.ts
      ui/UserLists.tsx
    uiShell/
      store/uiSlice.ts
      ui/Sidebar.tsx

---

## 2) Data Layer (Provider + Repository) — key extensibility
### Interfaces
- `IDataProvider` (source of truth for remote/local files)
- `StockRepository` (domain-friendly methods; uses provider)
- `CacheService` (TTL cache for provider responses)

### Why this matters (tip)
Keep React components **not aware** of CSV/Yahoo/server differences:
- UI → calls store actions
- store → calls repository
- repository → calls provider
- provider → fetches + caches + parses

---

## 3) Data Loading Strategy (CSV in public/data) — practical tips
### Tip: Add manifest to avoid hard-coded file names
`/public/data/manifest.json`:
- list symbols
- optional metadata (sector, tags, updatedAt)
This prevents “directory listing” hacks and makes paging/search easier.

### Tip: CSV parsing
- Use streaming only if CSV huge; otherwise parse in memory.
- Validate headers; normalize column names.
- Convert numbers safely (`Number()` with fallback).

### Tip: Cache
- Local-first: localStorage for small; IndexedDB for big (later).
- Implement TTL:
  - internal key: `pnf:{provider}:{resource}:{version}`
  - store `{ value, expiresAt }`

---

## 4) Zustand Store — slices pattern (implementation tips)
### Slice separation
- `stockSlice`: symbols, selected, charts metadata, loading, errors
- `searchSlice`: query, suggestions, selectedSymbol
- `userListsSlice`: followed, likes, custom lists, import/export
- `uiSlice`: sidebar open, layout mode, filters

### Tip: Avoid “async in components”
All async fetch should live in store actions:
- `stockSlice.actions.loadManifest()`
- `stockSlice.actions.loadSymbol(symbol)`
- `searchSlice.actions.setQuery(q)` (and debounced suggestion)

### Tip: Persist only what matters
Persist:
- followed stocks
- likes/dislikes
- custom lists
Do NOT persist:
- large chart blobs (cache service handles that)

---

## 5) Components (UI) — implementation tips

## 5.1 App Shell
- `Header`: SearchBar + layout toggles + import/export
- `Sidebar`: navigation + lists zones (DnD-ready wrapper)
- `Main`: StockGrid
- `Footer`: minimal stats

### Tip: keep “smart” logic out of presentational components
- `StockGridContainer` reads store; `StockGrid` renders list.
- `StockCardContainer` loads/prefetches symbol; `StockCard` renders.

## 5.2 StockCard (flip card)
Front:
- PnF image/canvas + quick actions
Back:
- stats + weekly summary + icons + like/follow

### Tip: flip UX
- Use CSS 3D transform; prefer click/tap toggle (not hover-only).
- Provide keyboard accessible toggle (Enter/Space).

### Tip: PnF chart rendering strategy
Phase 1: use existing images (fast migration).
- `<img src="/data/pnf-images/{symbol}.png" />` or computed URL
Phase 2: render from data (when ready).
Your provider can later return either:
- `type: "image"` with url
- `type: "matrix"` with rows/cols

---

## 6) Social & Gamification (local-first) — product tips
### Keep it simple but structured
- `followed: Record<symbol, true>`
- `reactions: Record<symbol, { like: number; dislike: number; myVote?: "like"|"dislike" }>`
- `lists: { id, name, symbols[] }[]`

### Tip: Import/Export UX
- Export button generates JSON file download.
- Import button reads file; validates schema; merges or replaces.
- Add “dry run summary”: how many symbols added/removed.

---

## 7) Setup / Migration Steps (practical execution order)

### Step A — foundation
- Vite + React 19 + TS
- routing (optional now) + layout shell
- Zustand store w/ slices
- Data provider + cache service

### Step B — data visible ASAP
- Add `/public/data/manifest.json`
- Implement `CsvDataProvider.getManifest()`
- Render a grid of symbols (placeholders)

### Step C — PnF rendering
- Phase 1: render existing images
- Add StockCard flip + follow/like

### Step D — search + sidebar
- Search input + minimal filtering
- Sidebar open/close + lists panel (no DnD yet)

### Step E — import/export
- JSON export/import for followed + lists

---

## 8) Verification Plan (with extra senior checks)

### Automated
- `npm run build` (must pass)
- Add minimal tests later:
  - provider parsing test
  - store reducer/actions test (vitest)

### Manual (must-do checklist)
- CSV fetch works from `/public/data` in dev + production build.
- Cache TTL works (force expiry, confirm refetch).
- Provider swap simulation:
  - switch `CsvDataProvider` → mock provider without UI changes.
- Responsiveness:
  - grid columns adapt
  - sidebar overlays on mobile
- Persistence:
  - refresh keeps followed/likes/lists

---

## 9) Risks + mitigation
- **CORS / file paths** in production: always use relative `/data/...` with `base` in vite config if hosted under subpath.
- **Big CSV**: add manifest + lazy-load per symbol (don’t load all charts at once).
- **State bloat**: keep chart blobs out of Zustand; keep them in cache service or component-level state keyed by symbol.

---

## 10) “Next features” hooks (so you don’t repaint later)
- DnD: ensure `StockCard` is a single wrapper element; avoid nested pointer traps.
- Tags/filters: plan `symbolMeta.tags[]` now (even empty).
- Server provider: keep `IDataProvider` methods aligned with future endpoints.
Implementation tips I’d actually add immediately (no extra features, just prevents pain):

Add manifest.json now (even if generated by python) — otherwise you’ll end up hardcoding symbol lists in TS.

Do lazy load per symbol (grid shows cards, card fetches chart on mount/visible) to avoid 6,000-symbol freeze.

Keep “chart payloads” out of Zustand; store only status + pointers/keys.