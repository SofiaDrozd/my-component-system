# React Component System

A reusable, accessible, and documented component library built with **React**, **TypeScript**, and **SASS**.  
This project adopts a **Storybook-first development methodology**.

---

## 📂 Project Structure

This project uses the **Index Pattern** and keeps components modular and isolated.
Styles are written using **SASS** and scoped per component.

```
src/
├── components/
│   ├── Input/
│   │   ├── index.tsx                 # Component logic
│   │   └── index.module.sass         # Component-specific styles
│   ├── SidebarMenu/
│   │   ├── index.tsx
│   │   └── index.module.sass
│   └── Toast/
│       ├── index.tsx
│       └── index.module.sass
├── stories/                   # Storybook files are separated here
│   ├── Input.stories.tsx
│   ├── SidebarMenu.stories.tsx
│   └── Toast.stories.tsx
├── index.css                  # Global styles
└── main.tsx                   # Entry point
```

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Storybook

To view components, interact with demos, and read documentation:

```bash
npm run storybook
```

Storybook will start at:

```
http://localhost:6006
```

### 3. View Info Page

The main application entry point serves as a landing page with instructions.

```bash
npm run dev
```

---

## 🧩 Components

### 1. Input

A versatile form field with built-in accessibility and validation states.

**Features:**

- Toggleable password visibility
- Clear button for quick reset
- Support for start icons
- Error state styling with accessible descriptions
- Fully accessible (proper aria attributes & label linking)
- SASS-based modular styling

---

### 2. Toast

A notification system for providing feedback.

**Features:**

- Auto-dismiss with configurable duration
- Variants: **Success**, **Error**, **Warning**, **Info**
- Animated entry and exit
- Keyboard accessible close button

---

### 3. Sidebar Menu

A collapsible navigation drawer.

**Features:**

- Recursive rendering for infinite nesting
- Backdrop overlay for mobile-friendly interaction
- Smooth SASS transitions
- Screen-reader & keyboard accessible (ARIA managed)

---

## 🛠 Tech Stack

- **React 18**
- **TypeScript**
- **SASS (SCSS)** with CSS Variables for theming
- **Lucide React**
- **Storybook**
- **Vite**

---

## ♿ Accessibility (A11y)

All components are tested to meet **WCAG AA**:

- **Color Contrast:** Verified contrast ratios
- **Screen Readers:** All interactive elements have visible text or `aria-label`
- **Forms:** Inputs properly linked to labels via `id` and `htmlFor`

---

## 📸 Component Overview

### 1. Storybook UI

The project uses Storybook to organize components into sections: **Input**, **Feedback**, and **Navigation**.

![Storybook UI](./src/docs/images/storybook-ui.png)

---

### 2. Input Component

Custom input field supporting different types (text, password, number) and features like **password visibility toggle** and **clear button**.

|               Password Toggle (Show/Hide)               |                      Clearable Input                      |
| :-----------------------------------------------------: | :-------------------------------------------------------: |
| ![Input Password](./src/docs/images/input-password.png) | ![Input Clearable](./src/docs/images/input-clearable.png) |

---

### 3. Toast Notification

Auto-dismissible notifications that slide in from the bottom right. Supports 4 types: `success`, `error`, `info`, `warning`.

|                     Success State                     |                    Error State                    |
| :---------------------------------------------------: | :-----------------------------------------------: |
| ![Toast Success](./src/docs/images/toast-success.png) | ![Toast Error](./src/docs/images/toast-error.png) |

---

### 4. Sidebar Menu

A recursive sidebar navigation that slides from the right. Supports **multi-level nested items** (accordion style) and backdrop click-to-close.

|                    Closed State                     |              Open State (Nested Items)              |
| :-------------------------------------------------: | :-------------------------------------------------: |
| ![Sidebar Closed](./src/docs/images/start-open.png) | ![Sidebar Open](./src/docs/images/sidebar-open.png) |

---
