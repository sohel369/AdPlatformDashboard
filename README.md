# Advertising Platform UI - Production-Ready SaaS Dashboard

A modern, clean, and production-ready advertising management dashboard built with HTML and CSS. Designed with React-friendly class structures and inspired by industry leaders like Stripe Dashboard, Google Ads, and HubSpot.

## 🎯 Features

### Complete Screen Set
1. **Main Dashboard** (`index.html`)
2. **Campaign Creation** (`create-campaign.html`)
3. **Geo-Targeting** (`geo-targeting.html`)
4. **Pricing Visualization** (`pricing.html`)
5. **Analytics** (`analytics.html`)

### Design Philosophy
- **Modern SaaS Aesthetic**: Clean layouts, subtle shadows, light-gray backgrounds
- **React-Compatible**: All classes follow React-friendly naming conventions
- **CSS Variables**: Centralized design system for easy customization
- **Multi-Language Ready**: Suitable for 11 countries + multi-language UI
- **Responsive Design**: Mobile-first approach with breakpoints at 768px and 1024px

## 📁 File Structure

```
React.js-compatible Advertising Platform UI/
│
├── index.html              # Main dashboard with KPI cards and activity feed
├── create-campaign.html    # Campaign creation with drag-and-drop uploader
├── geo-targeting.html      # Geographic targeting with map integration
├── pricing.html            # Pricing tiers with discount visualization
├── analytics.html          # Analytics dashboard with chart containers
├── styles.css              # Complete design system with CSS variables
└── README.md              # This file
```

## 🎨 Design System

### CSS Variables
Located in `styles.css`, the design system includes:

#### Color Palette
- `--primary`: #0066FF (Primary blue)
- `--secondary`: #6C63FF (Secondary purple)
- `--success`: #00C48C (Success green)
- `--warning`: #FFA500 (Warning orange)
- `--danger`: #FF4757 (Error red)
- `--bg`: #F7F9FC (Background)
- `--border`: #E1E8ED (Border color)
- `--text-primary`: #1A2332 (Primary text)
- `--text-secondary`: #5E6C84 (Secondary text)

#### Spacing
- `--spacing-xs` to `--spacing-xxl`: 8px to 48px

#### Typography
- Font family: System fonts with Inter fallback
- Font sizes: 12px to 32px
- Weight: 400, 500, 600, 700

#### Shadows
- `--shadow-sm`: Subtle 3px shadow
- `--shadow-md`: Medium 12px shadow
- `--shadow-lg`: Large 24px shadow
- `--shadow-hover`: Hover state with primary color

## 📄 Screen Details

### 1. Main Dashboard (`index.html`)
**Features:**
- Left sidebar navigation (Dashboard, Campaigns, Create Campaign, Analytics, Billing, Notifications)
- 4 KPI cards: Total Spend, Impressions, CTR, Budget Remaining
- Active campaigns list with status indicators
- Recent activity feed
- Quick action buttons
- Responsive grid layout

**Key Classes:**
- `.sidebar-nav` - Sidebar container
- `.kpi-card` - KPI metric cards
- `.activity-list` - Activity feed container
- `.btn-primary` - Primary action button

### 2. Campaign Creation (`create-campaign.html`)
**Features:**
- Campaign details form (name, budget, dates)
- Drag-and-drop upload zone for GIF, images, videos
- Ad preview frames:
  - **Desktop**: 728×90, 300×250, 160×600, 336×280
  - **Mobile**: 320×50, 300×250, 320×100, 320×480
- Inline text editor with character limits
- Targeting options selector
- Link to geo-targeting configuration

**Key Classes:**
- `.upload-zone` - Drag-and-drop area
- `.preview-frame` - Ad preview container
- `.form-group` - Form field wrapper
- `.form-input` - Text inputs and selects

### 3. Geo-Targeting (`geo-targeting.html`)
**Features:**
- Two-column layout
- Google Maps integration container (ready for API)
- 30-mile radius circle visualization
- Postcode/ZIP code input
- Interactive radius slider (1-100 miles)
- Coverage statistics with dynamic updates
- Exclusion zones configuration
- Country/Region/City selectors

**Key Classes:**
- `.map-wrapper` - Map container (600px height)
- `.slider` - Custom styled range input
- `.grid-2` - Two-column responsive grid

**JavaScript:**
- Dynamic radius calculation
- Real-time reach estimation
- Coverage area updates

### 4. Pricing Visualization (`pricing.html`)
**Features:**
- Radius-based pricing cards (Local, Regional, Metropolitan, Enterprise)
- Commitment discount tiers:
  - **6-month plan**: 15% discount
  - **12-month plan**: 25% discount
- Base fee structure (Setup: $299, Platform: 8.5%)
- Total cost calculator with itemized breakdown
- Money-back guarantee section
- Feature comparison table

**Key Classes:**
- `.pricing-card` - Pricing tier card
- `.pricing-value` - Price display
- `.pricing-discount` - Discount badge
- `.pricing-grid` - Responsive pricing layout

**Design Elements:**
- Soft borders with `var(--border)`
- Blue accents with `var(--primary)`
- Featured card highlighting
- Gradient cost calculator

### 5. Analytics (`analytics.html`)
**Features:**
- 6 performance KPI cards
- Line chart container (performance over time)
- Bar chart container (campaign comparison)
- Donut chart container (budget distribution)
- Top performing campaigns table
- Geographic performance breakdown (6 countries)
- Export options (CSV, Excel, Email reports)
- Date range selector

**Key Classes:**
- `.chart-container` - Chart placeholder
- `.chart-grid` - Chart layout grid
- `.kpi-grid` - KPI cards layout
- Activity table with hover effects

## 🎯 React-Friendly Class Names

All classes follow React-compatible naming conventions:
- `campaign-card`
- `sidebar-nav`
- `map-wrapper`
- `upload-zone`
- `preview-frame`
- `pricing-card`
- `chart-container`
- `form-group`
- `btn-primary`

## 🔌 Integration Points

### Chart Libraries
The analytics page includes placeholder containers ready for:
- **Chart.js**
- **D3.js**
- **Recharts** (React)
- **ApexCharts**

### Map Integration
- `#map-container` div ready for Google Maps API
- 600px × 500px container
- Radius circle visualization support

### File Upload
- Drag-and-drop zone supports: GIF, JPG, PNG, MP4, MOV
- Max file size: 50MB
- Multiple file support

## 📱 Responsive Breakpoints

### Desktop (> 1024px)
- Full sidebar (260px)
- Multi-column layouts
- All features visible

### Tablet (768px - 1024px)
- Narrow sidebar (220px)
- Adjusted grid layouts
- Optimized spacing

### Mobile (< 768px)
- Horizontal sidebar
- Single column layouts
- Touch-optimized controls
- Larger tap targets

## 🌍 Multi-Language Support

The design supports 11 countries:
1. United States
2. United Kingdom
3. Canada
4. Australia
5. Germany
6. France
7. Spain
8. Italy
9. Netherlands
10. Belgium
11. Switzerland

All text is semantic and ready for i18n libraries.

## 🎨 Customization

### Changing Colors
Edit CSS variables in `styles.css`:

```css
:root {
  --primary: #0066FF;        /* Your brand color */
  --secondary: #6C63FF;      /* Secondary accent */
  --bg: #F7F9FC;             /* Background color */
}
```

### Adjusting Spacing
Modify spacing variables:

```css
:root {
  --spacing-md: 16px;        /* Base spacing unit */
  --spacing-lg: 24px;        /* Large spacing */
}
```

### Typography
Update font settings:

```css
:root {
  --font-family: 'Your Font', sans-serif;
  --font-size-md: 16px;
}
```

## 🚀 Getting Started

1. Open any HTML file in a modern web browser
2. No build process required - pure HTML/CSS
3. All pages are interconnected via navigation
4. Forms are ready for backend integration

## 📊 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Safari (iOS 12+)
- Chrome Mobile (Android 8+)

## 🔧 Technical Notes

### No External Dependencies
- Pure HTML5 and CSS3
- No JavaScript frameworks required
- No build tools needed
- Ready for React migration

### Accessibility
- Semantic HTML5 elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Proper heading hierarchy
- Color contrast WCAG AA compliant

### Performance
- Minimal CSS (< 20KB)
- Optimized selectors
- CSS variables for fast updates
- No render-blocking resources

## 💡 Best Practices Implemented

1. **Semantic HTML**: Proper use of `<nav>`, `<main>`, `<section>`, `<header>`
2. **SEO Optimized**: Meta descriptions, title tags, heading structure
3. **Maintainable**: Consistent naming, organized CSS, clear structure
4. **Scalable**: CSS variables, modular components, grid layouts
5. **Professional**: No lorem ipsum, realistic data, polished design

## 📝 License

This is a design template. Customize and use as needed for your projects.

## 🤝 Contributing

This is a production-ready template. Feel free to:
- Customize colors and branding
- Add JavaScript interactivity
- Integrate with backend APIs
- Convert to React components
- Add chart libraries
- Implement Google Maps

---

**Built with modern web standards and designed for professional SaaS applications.**
