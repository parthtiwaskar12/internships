# UpToSkills Student Portal - Branding Guide

## Overview

This document outlines the branding implementation for the UpToSkills Student Portal, integrating the UpToSkills company branding throughout the web application.

## Logo Implementation

### UpToSkillsLogo Component

- **Location**: `src/app/components/ui/UpToSkillsLogo.tsx`
- **Props**:
  - `size`: 'sm' | 'md' | 'lg' (default: 'md')
  - `showText`: boolean (default: true)
  - `variant`: 'default' | 'white' | 'dark' (default: 'default')
  - `className`: string (optional)

### Logo Placement

#### 1. **Navbar** (`src/app/components/layout/Navbar.tsx`)

- UpToSkills logo appears in the top-left corner
- Visible on all pages
- Responsive sizing (sm on mobile/tablet, adapts on desktop)
- Text "UPTOSKILLS Courses" displayed next to icon on desktop

#### 2. **Sidebar** (`src/app/components/layout/Sidebar.tsx`)

- UpToSkills logo appears at the top of the sidebar
- Visible when sidebar is expanded (not in collapsed state)
- Consistent branding with navbar
- Hidden on collapsed state for better space utilization

#### 3. **Automatic Coverage**

The logo automatically appears on all pages because:

- Navbar and Sidebar wrap all page content in `App.tsx`
- No additional changes needed for individual pages
- Ensures consistent branding across the entire application

## Color System

### Primary Colors

- **Teal**: `#009DB5` - Primary action, links, active states
- **Orange**: `#F97316` - Call-to-action buttons, secondary focus

### Secondary Colors

- **Navy**: `#1A2D4F` - Sidebar background, text contrast
- **Green**: `#2ECC71` - Success states, positive indicators
- **Purple**: `#7C3AED` - Sessions, secondary features
- **Amber**: `#F59E0B` - Performance, charts
- **Red**: `#EF4444` - Destructive actions, errors

### Neutrals

- **White**: `#FFFFFF` - Card backgrounds, modals
- **Light Gray**: `#F8FAFC` - Page backgrounds
- **Mid Gray**: `#475569` - Secondary text
- **Dark Gray**: `#0F172A` - Primary text

## Component Updates

### Button Variants

- **default** (Teal): Primary actions, navigation
- **orange**: Call-to-action buttons, promotional actions
- **secondary**: Alternative actions
- **outline**: Less prominent actions
- **ghost**: Transparent backgrounds
- **destructive**: Delete, logout actions

### Button Usage

```tsx
// Primary action (Teal)
<Button variant="primary" size="sm">Action</Button>

// CTA (Orange)
<Button variant="orange" size="sm">Get Started</Button>

// Secondary
<Button variant="secondary">Learn More</Button>
```

## Global Styling

### Navbar

- **Background**: White
- **Logo**: UpToSkills branding (orange/teal gradient)
- **Search Bar**: Teal accent on focus
- **Buttons**: Orange CTA, teal primary actions
- **Height**: 4rem (fixed)
- **Responsive**: Hides search on mobile, shows menu toggle

### Sidebar

- **Background**: Navy (`#1A2D4F`)
- **Logo**: White text with UpToSkills icon
- **Active State**: Teal highlight with border
- **Icons**: Color-coded per category
- **Width**: 60px (collapsed) / 240px (expanded)
- **Responsive**: Mobile overlay, collapsible on tablet

### Cards & Components

- **Primary Accent**: Teal for active/focus states
- **Secondary Accent**: Orange for promotional content
- **Border Color**: Light gray
- **Shadow**: Subtle for depth

## Implementation Details

### File Structure

```
src/
├── app/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx (UpToSkills logo integrated)
│   │   │   └── Sidebar.tsx (UpToSkills logo integrated)
│   │   └── ui/
│   │       ├── UpToSkillsLogo.tsx (New component)
│   │       ├── button.tsx (Updated with orange variant)
│   │       └── index.ts (Logo exported)
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── Courses.tsx
│   │   ├── Assignments.tsx
│   │   ├── Sessions.tsx
│   │   ├── Performance.tsx
│   │   ├── Profile.tsx
│   │   ├── Notifications.tsx
│   │   └── Settings.tsx
│   └── App.tsx (Navbar & Sidebar wrap all pages)
└── styles/
    └── theme.css (Color variables defined)
```

## Responsive Design

### Mobile (< 768px)

- Logo shown in navbar only (compact)
- Sidebar appears as overlay when menu button clicked
- Logo hidden from sidebar on mobile
- Stack layout for better mobile experience

### Tablet (768px - 1024px)

- Logo in navbar (full size)
- Sidebar in collapsed state by default
- Logo hidden from collapsed sidebar
- Can expand sidebar on demand

### Desktop (> 1024px)

- Logo visible in navbar and sidebar
- Full sidebar always visible
- Search visible in navbar
- Optimal spacing and layout

## Branding Consistency Checklist

- ✅ Logo appears in navbar on all pages
- ✅ Logo appears in sidebar header
- ✅ Color scheme matches UpToSkills (orange & teal)
- ✅ Button variants updated (orange for CTA)
- ✅ Sidebar background uses navy (UpToSkills style)
- ✅ Navigation icons color-coded
- ✅ Responsive design maintained
- ✅ Proper spacing and alignment
- ✅ Accessibility considered
- ✅ Hover states using brand colors

## Pages Using Logo

The logo is automatically displayed on all these pages:

1. Dashboard (`/`)
2. My Courses (`/courses`)
3. Assignments (`/assignments`)
4. Sessions (`/sessions`)
5. Projects (`/projects`)
6. Performance (`/performance`)
7. Interviews (`/interviews`)
8. Notifications (`/notifications`)
9. Profile (`/profile`)
10. Settings (`/settings`)

## Future Enhancements

1. **Logo Animation**: Add subtle animation on brand color hover
2. **Dark Mode**: Create dark mode variant of logo
3. **Branding Icons**: Create UpToSkills-themed icons for features
4. **Loading States**: Add UpToSkills branded loading animation
5. **Error Pages**: Custom error pages with branding
6. **Welcome Toast**: Show welcome message with logo on first visit

## Color Customization

To update brand colors globally, modify `src/styles/theme.css`:

```css
:root {
  --orange: #f97316; /* UpToSkills Orange */
  --teal: #009db5; /* UpToSkills Teal */
  --navy: #1a2d4f; /* Dark background */
  /* ... other colors */
}
```

## Support

For branding-related questions or to update the design system, refer to:

- Component files for implementation details
- `theme.css` for color variables
- `UpToSkillsLogo.tsx` for logo customization
- Individual page components for page-specific styling
