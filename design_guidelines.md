# TariffSense Design Guidelines

## Design Approach: Carbon Design System Adaptation
**Justification**: For a government data analysis platform serving policy makers and business analysts, we'll adapt IBM's Carbon Design System principles - specifically designed for data-heavy enterprise applications. This ensures professional credibility, accessibility compliance, and clarity in complex data presentations while incorporating Indian government visual identity.

## Core Design Principles
- **Authority & Trust**: Government-grade professionalism with official color integration
- **Data Clarity**: Information hierarchy that guides decision-making
- **Efficiency**: Quick access to insights with minimal cognitive load
- **Accessibility**: WCAG AAA compliance for government standards

## Color Palette

### Primary Colors (Dark Mode)
- **Deep Navy Base**: 220 25% 12% (background)
- **Card Surface**: 220 20% 16% (elevated surfaces)
- **Saffron Accent**: 25 95% 58% (primary actions, highlights)
- **India Blue**: 210 85% 52% (secondary actions, links)
- **Ashoka Green**: 145 65% 42% (success states, positive metrics)

### Light Mode
- **Clean White Base**: 0 0% 98%
- **Light Gray Surface**: 220 15% 96%
- **Saffron Primary**: 25 88% 50%
- **India Blue**: 210 80% 48%
- **Ashoka Green**: 145 60% 38%

### Data Visualization Colors
- **Competitiveness Gradient**: Green (high) → Amber → Red (low)
- **Sector Colors**: Distinct hues for 8-10 major sectors
- **Chart Backgrounds**: Subtle 220 15% 18% (dark) / 220 10% 99% (light)

### Semantic Colors
- **High Alert**: 0 75% 50% (critical tariff issues)
- **Warning**: 38 92% 50% (moderate concern)
- **Success**: 145 65% 42% (strong competitiveness)
- **Info**: 210 85% 52% (neutral insights)

## Typography

### Font Families
- **Headings**: 'Inter', system-ui, sans-serif (Professional, government-appropriate)
- **Body**: 'Inter', system-ui, sans-serif (Consistent readability)
- **Data/Metrics**: 'JetBrains Mono', monospace (Tabular alignment)

### Type Scale
- **Hero Dashboard Title**: text-4xl/5xl font-bold (36-48px)
- **Section Headers**: text-2xl/3xl font-semibold (24-30px)
- **Card Titles**: text-lg/xl font-semibold (18-20px)
- **Body Text**: text-base (16px)
- **Metrics/Numbers**: text-3xl/4xl font-bold with tabular-nums
- **Labels**: text-sm font-medium (14px)
- **Captions**: text-xs (12px)

## Layout System

### Spacing Primitives
Use Tailwind units: **2, 3, 4, 6, 8, 12, 16, 20**
- Tight spacing: p-2, gap-3
- Standard spacing: p-4, gap-6, m-8
- Section spacing: py-12, py-16, py-20

### Grid System
- **Dashboard**: 12-column grid with sidebar (max-w-7xl container)
- **Sidebar**: w-64 fixed navigation (collapsed to w-20 on mobile)
- **Main Content**: Flexible grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- **Data Cards**: min-w-80 for metric cards
- **Forms**: max-w-2xl centered for input sections

## Component Library

### Navigation
- **Top Bar**: Fixed header with h-16, saffron accent strip (h-1), logo, search, user profile
- **Sidebar**: Vertical navigation with icons, collapsed state, active indicators using india-blue
- **Breadcrumbs**: Show hierarchy with chevron separators

### Dashboard Components
- **Metric Cards**: 
  - Elevated surface with rounded-xl
  - Large number display (text-4xl font-bold)
  - Trend indicator (↑/↓ with percentage)
  - Comparison to previous period
  - Micro-sparkline chart
  
- **Sector Analysis Grid**:
  - Grid layout showing 6-8 sectors
  - Color-coded competitiveness indicators
  - Quick-view metrics (CI, Export Growth, Tariff Rate)
  - Click to expand for detailed analysis

- **TECA Calculator Panel**:
  - Prominent placement (top or center-right)
  - 5 input fields with labels and helper text
  - Real-time CI calculation
  - Visual gauge showing competitiveness level
  - Suggestion box with interpretation

### Data Visualization
- **Charts**: Use Recharts/Chart.js with carbon design tokens
  - Line charts for trend analysis
  - Bar charts for sector comparisons
  - Donut charts for composition
  - Scatter plots for correlation analysis
  - Color-coded by competitiveness ranges

- **Tables**:
  - Striped rows with hover states
  - Sortable columns with icons
  - Fixed header on scroll
  - Action buttons per row
  - Pagination (10/25/50 items)

### Forms & Inputs
- **Input Fields**:
  - Rounded-lg borders
  - Floating labels or top-aligned
  - Helper text below
  - Error states in red
  - Icon prefixes for context (%, ₹, etc.)

- **Buttons**:
  - Primary: Saffron background, white text, rounded-lg, px-6 py-3
  - Secondary: India blue with outline
  - Tertiary: Ghost style with hover background
  - Sizes: sm (px-3 py-1.5), md (px-4 py-2), lg (px-6 py-3)

### Modals & Overlays
- **Analysis Details Modal**: Full-screen or max-w-4xl with detailed sector breakdown
- **Comparison Tool**: Side-by-side sector analysis in split view
- **Export Options**: Dropdown with PDF/CSV/Excel choices

## Images

### Hero Section
**Large Hero Banner**: 
- Full-width background showcasing modern Indian industry/exports (shipping containers, tech hub, manufacturing)
- Overlay: Semi-transparent navy gradient (from 220 25% 12% 80% to transparent)
- Height: h-96 on desktop, h-64 on mobile
- Contains: Main headline, subheadline, primary CTA (saffron button with blurred background), quick stats bar

### Dashboard Icons
- Sector category icons (manufacturing, textiles, electronics, pharmaceuticals)
- Flag icons for export destinations
- Trend arrows and status indicators

## Animations
**Minimal, purposeful only**:
- Metric counter animations on dashboard load
- Smooth transitions for modal open/close (duration-200)
- Hover lift on cards (translate-y-1)
- Chart data entrance animations (stagger by 50ms)

## Unique Design Elements
- **Competitiveness Gauge**: Semi-circular gauge showing CI score with color zones
- **Policy Impact Timeline**: Horizontal timeline showing tariff changes and export outcomes
- **Sector Heatmap**: Visual grid showing all sectors color-coded by competitiveness
- **Export Opportunity Radar**: Multi-axis chart showing sector potential across dimensions

## Accessibility
- ARIA labels on all interactive elements
- Keyboard navigation for all functions
- Color contrast ratio minimum 7:1 (AAA)
- Screen reader announcements for metric updates
- Focus indicators with 3px saffron outline

This design creates a authoritative, data-driven platform that balances Indian government identity with modern enterprise UX standards for professional policy analysis.