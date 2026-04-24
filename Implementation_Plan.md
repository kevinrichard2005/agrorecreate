# Implementation Plan: AgroLink NGO Redesign

## 1. Project Setup and Architecture
- **Framework**: React 19 with Vite for fast build and HMR.
- **Styling**: Tailwind CSS v4 for utility-first styling, with custom color variables for the "Premium Nature" theme.
- **Icons**: `lucide-react` (v1 compatible set) for scalable SVG icon sets.
- **Animations**: `framer-motion` for scroll-triggered animations, page transitions, and smooth interactions.
- **Component Architecture**: Modular folder structure (`src/components`, `src/assets`).

## 2. Design System & Theme
- **Color Palette**:
  - Primary Green: `#2D5A27` (Earth/Forest)
  - Secondary Blue: `#1B4B60` (Ocean/Water)
  - Background/Base: Sandy Beige (#F5F5DC or similar soft beige) and crisp white backgrounds with glassmorphism.
- **Typography**: `Outfit` for headings (modern, rounded) and `Inter` for body text (highly readable).
- **Glassmorphism**: Robust utility classes for frosted glass effects on cards, navbars, and overlays.

## 3. Core Components Breakdown
### Navbar
- Sticky top navigation.
- Transparent background turning into glassmorphism on scroll.
- Links to main sections and a CTA "Join Network".

### Hero Section
- Dynamic split layout or full-width ambient video/image of fields intersecting with ocean/water.
- High-contrast typography.
- Floating metric cards to add depth (e.g., "12k+ Farmers Active").

### Market Ticker
- A continuous horizontal scrolling ticker at the bottom of the hero or fixed at the bottom of the screen.
- Real-time/mock data showing price per kg of crops and fish.

### Services Grid
- Grid of modular cards with themed color accents and hover effects.

### Stats Tracker
- Counters for impact (Farmers, Villages, Revenue).

### Testimonials Slider
- Elegant sliders for "Voices from the Field".

### Resource Hub
- Categorized resources for farmers and fishers.

### Contact / Join Form
- Accessible form with validation.

## 4. Final Polish
- Ensure WCAG AA contrast.
- Performance optimization.
- Responsive review.
