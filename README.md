# React Component Library

A UI component library built with React and TypeScript, showcased with Storybook.

## Quick Start

### Install Dependencies
```bash
npm install
```

### Run Storybook
```bash
npm run storybook
```

### Run Development Server
```bash
npm run dev
```

## Components

### 1. Input
Smart input component with support for:
- Different types: `text`, `password`, `number`, `email`
- Password visibility toggle (for `password` type)
- Clear button (with `clearable` option)
- Validation and error display
- Disabled state

**Key Props:**
- `type` - input type
- `clearable` - show clear button
- `error` - error message text
- `disabled` - disabled state
- `label` - input label

### 2. Toast
Notification component with support for:
- Different types: `success`, `error`, `warning`, `info`
- Auto-dismiss after specified duration
- Appear/disappear animations
- Different screen positions
- Manual close functionality

**Key Props:**
- `type` - notification type
- `message` - notification text
- `duration` - display duration (0 = infinite)
- `position` - screen position
- `showCloseButton` - show close button

### 3. SidebarMenu
Sidebar menu component with support for:
- Slide animation from the right side
- Nested menu items (2+ levels)
- Expand/collapse submenus
- Click outside to close
- Icons for menu items

**Key Props:**
- `items` - array of menu items
- `isOpen` - open state
- `onClose` - close handler
- `title` - menu title

## Project Structure

```
src/
├── components/
│   ├── Input/
│   │   ├── Input.tsx
│   │   ├── Input.css
│   │   ├── Input.stories.tsx
│   │   └── index.ts
│   ├── Toast/
│   │   ├── Toast.tsx
│   │   ├── Toast.css
│   │   ├── Toast.stories.tsx
│   │   └── index.ts
│   └── SidebarMenu/
│       ├── SidebarMenu.tsx
│       ├── SidebarMenu.css
│       ├── SidebarMenu.stories.tsx
│       └── index.ts
├── stories/
└── index.ts
```

## Storybook Stories

Each component has a set of stories that demonstrate:
- Basic usage variants
- Different component states
- Property combinations
- Interactive demos

### Input Stories:
- Basic input
- Password with visibility toggle
- Input with clear functionality
- Different types (number, email)
- Error states
- Disabled state

### Toast Stories:
- All notification types
- Different positions
- With/without auto-close
- Long messages

### SidebarMenu Stories:
- Simple menu
- Nested menu
- Deep nested menu
- Menu without icons

## Technologies

- **React 18** - core library
- **TypeScript** - type safety
- **Storybook** - documentation and demos
- **Lucide React** - icons
- **CSS3** - styling with animations
- **Vite** - build tool

## 📱 Responsive Design

All components are responsive and work across different screen sizes.

## 🎯 Features

- ✅ Full TypeScript typing
- ✅ Accessibility (ARIA)
- ✅ Animations and transitions
- ✅ Modular architecture
- ✅ Storybook documentation
- ✅ ESLint + Prettier

## 🚀 Commands

```bash
# Development
npm run dev              # Start Vite dev server
npm run storybook        # Start Storybook

# Build
npm run build            # Build project
npm run build-storybook  # Build Storybook

# Linting
npm run lint             # Check code
npm run lint:fix         # Auto-fix issues
```

## 📸 Screenshots

### Input Component
- Basic state
- Password with visibility
- With clear button
- Error state

### Toast Component
- Success notification
- Error notification
- Warning notification
- Info notification

### SidebarMenu Component
- Closed menu
- Open simple menu
- Nested menu
- Expanded submenu

*Add actual screenshots here after creating the components*

## Possible Improvements

- [ ] Dark theme support
- [ ] More input types
- [ ] Toast container for multiple notifications
- [ ] Keyboard navigation in menu
- [ ] Unit tests
- [ ] Additional Storybook addons

## Interactive Controls

The Storybook setup includes interactive controls for:
- Input: type, clearable, disabled, error state
- Toast: type, position, duration, close button
- SidebarMenu: different menu configurations

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-component-library
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start Storybook**
   ```bash
   npm run storybook
   ```

4. **View components**
   - Open http://localhost:6006
   - Navigate through different stories
   - Use controls to interact with components

## Assessment Criteria

This project demonstrates:
- **Code Quality**: Clean, readable TypeScript code
- **Component Design**: Reusable, configurable components
- **User Experience**: Smooth animations and interactions
- **Documentation**: Comprehensive Storybook stories
- **Best Practices**: Modern React patterns and TypeScript usage