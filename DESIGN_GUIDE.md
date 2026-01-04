# 🎨 Design & Color Reference Guide

## Color Palette

### Primary Colors
```
Primary Green:    #86e751  ████████  RGB(134, 231, 81)
Secondary Green:  #1d5745  ████████  RGB(29, 87, 69)
Accent Green:     #7bc644  ████████  RGB(123, 198, 68)
```

### Background Colors
```
Dark Background:  #0f1f1a  ████████  RGB(15, 31, 26)
Light Background: #f8fff4  ████████  RGB(248, 255, 244)
```

### Usage Guidelines
- **Primary (#86e751)**: CTAs, important buttons, highlights
- **Secondary (#1d5745)**: Backgrounds, section dividers
- **Accent (#7bc644)**: Hover states, secondary buttons
- **Dark BG (#0f1f1a)**: Main background, dark mode
- **Light BG (#f8fff4)**: Light sections, text backgrounds

---

## Typography

### Font Families
```css
/* Headings */
font-family: 'Poppins', sans-serif;
font-weight: 600-700;

/* Body Text */
font-family: 'Inter', sans-serif;
font-weight: 400-500;

/* Special */
letter-spacing: 0.3px;
```

### Size Scale
```
H1: 48px - 56px  (Mobile: 36px)
H2: 36px - 40px  (Mobile: 28px)
H3: 28px - 32px  (Mobile: 24px)
H4: 24px
Body: 16px - 18px
Small: 14px
```

---

## UI Components

### Glassmorphism Cards
```css
.glass-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
}
```

### Gradient Borders
```css
.gradient-border {
  background: linear-gradient(145deg, #86e751, #7bc644);
  padding: 2px;
  border-radius: 12px;
}
```

### Buttons

**Primary Button:**
```css
background: #86e751;
color: #0f1f1a;
padding: 12px 32px;
border-radius: 8px;
font-weight: 600;
transition: all 0.3s ease;
```

**Secondary Button:**
```css
background: transparent;
color: #86e751;
border: 2px solid #86e751;
padding: 12px 32px;
border-radius: 8px;
```

---

## Spacing System

```
XS:  4px   (0.25rem)
S:   8px   (0.5rem)
M:   16px  (1rem)
L:   24px  (1.5rem)
XL:  32px  (2rem)
2XL: 48px  (3rem)
3XL: 64px  (4rem)
```

---

## Breakpoints

```css
/* Mobile First */
sm:  640px   /* Tablet */
md:  768px   /* Small Desktop */
lg:  1024px  /* Desktop */
xl:  1280px  /* Large Desktop */
2xl: 1536px  /* Extra Large */
```

---

## Animation Guidelines

### Duration
```
Fast:    150ms - 200ms
Normal:  300ms - 400ms
Slow:    500ms - 800ms
```

### Easing
```css
ease-in:     cubic-bezier(0.4, 0, 1, 1)
ease-out:    cubic-bezier(0, 0, 0.2, 1)
ease-in-out: cubic-bezier(0.4, 0, 0.2, 1)
```

### Common Animations
```javascript
// Fade In
{ opacity: 0 } → { opacity: 1 }

// Slide Up
{ y: 50 } → { y: 0 }

// Scale
{ scale: 0.9 } → { scale: 1 }

// Hover Lift
{ y: 0 } → { y: -10 }
```

---

## Section Layout

### Standard Section
```css
padding: 80px 0;        /* Desktop */
padding: 60px 16px;     /* Mobile */
max-width: 1280px;
margin: 0 auto;
```

### Container
```css
max-width: 1140px;
padding: 0 20px;
margin: 0 auto;
```

---

## Icons & Graphics

### Icon Size
```
Small:  16px - 20px
Medium: 24px - 32px
Large:  40px - 48px
XLarge: 64px+
```

### Icon Colors
- Primary actions: #86e751
- Secondary: #7bc644
- Neutral: #ffffff with opacity

---

## Shadow Styles

```css
/* Soft Shadow */
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

/* Medium Shadow */
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

/* Glass Shadow */
box-shadow: 0 8px 32px rgba(31, 38, 135, 0.37);

/* Hover Shadow */
box-shadow: 0 12px 24px rgba(134, 231, 81, 0.3);
```

---

## Border Radius

```css
Small:  4px
Medium: 8px
Large:  12px
XLarge: 16px
Round:  50% or 9999px
```

---

## States

### Hover States
```css
/* Buttons */
transform: translateY(-2px);
box-shadow: 0 6px 20px rgba(134, 231, 81, 0.4);

/* Cards */
transform: translateY(-8px);
box-shadow: 0 12px 24px rgba(0, 0, 0, 0.2);
```

### Active States
```css
transform: scale(0.98);
opacity: 0.9;
```

### Disabled States
```css
opacity: 0.5;
cursor: not-allowed;
pointer-events: none;
```

---

## Form Elements

### Input Fields
```css
background: rgba(255, 255, 255, 0.05);
border: 1px solid rgba(255, 255, 255, 0.2);
padding: 12px 16px;
border-radius: 8px;
color: #ffffff;

/* Focus */
border-color: #86e751;
outline: none;
box-shadow: 0 0 0 3px rgba(134, 231, 81, 0.2);
```

### Labels
```css
font-size: 14px;
font-weight: 500;
margin-bottom: 8px;
color: rgba(255, 255, 255, 0.9);
```

---

## Accessibility

### Color Contrast
- Text on dark: AAA rating (7:1)
- Large text: AA rating (4.5:1)
- UI elements: AA rating (3:1)

### Focus States
```css
outline: 2px solid #86e751;
outline-offset: 2px;
```

---

## Logo Guidelines

### Size Variations
```
Small:  120px × 40px
Medium: 180px × 60px
Large:  240px × 80px
```

### Clear Space
Minimum clear space: 1/4 of logo height

---

## Image Guidelines

### Formats
- **Photos**: WebP (fallback: JPG)
- **Graphics**: SVG or PNG
- **Icons**: SVG preferred

### Size Limits
- Hero images: < 500KB
- Project images: < 200KB
- Client logos: < 50KB
- Icons: < 10KB

### Aspect Ratios
- Hero: 16:9
- Projects: 4:3
- Clients: Square (1:1)
- Team: 1:1 or 4:5

---

## Grid System

### Column Layout
```css
/* Desktop */
grid-template-columns: repeat(12, 1fr);
gap: 24px;

/* Tablet */
grid-template-columns: repeat(8, 1fr);
gap: 16px;

/* Mobile */
grid-template-columns: repeat(4, 1fr);
gap: 12px;
```

---

## Loading States

### Skeleton
```css
background: linear-gradient(
  90deg,
  rgba(255, 255, 255, 0.1) 25%,
  rgba(255, 255, 255, 0.2) 50%,
  rgba(255, 255, 255, 0.1) 75%
);
animation: shimmer 2s infinite;
```

### Spinner
```css
border: 3px solid rgba(255, 255, 255, 0.1);
border-top-color: #86e751;
border-radius: 50%;
animation: spin 1s linear infinite;
```

---

## Z-Index Scale

```
0:    Base content
10:   Dropdowns
20:   Sticky elements
30:   Modals backdrop
40:   Modals
50:   Tooltips
100:  Notifications
9999: Dev tools
```

---

## Print Styles (Future)

```css
@media print {
  .no-print { display: none; }
  body { background: white; color: black; }
  a { text-decoration: underline; }
}
```

---

## Performance Budgets

- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Time to Interactive: < 3.5s
- Cumulative Layout Shift: < 0.1
- First Input Delay: < 100ms

---

**Design System Version**: 1.0.0  
**Last Updated**: January 2026  
**Maintained by**: Rudra Innovation Design Team
