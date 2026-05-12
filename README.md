# Global-Theme-Switch

# Light & Dark Mode Toggle (with Optional Disco Mode)

## Overview
This project is a simple React application that demonstrates how to implement a **theme toggle** between **Light Mode** and **Dark Mode** using React state and CSS variables.

As an optional enhancement, the project also includes a fun **Disco Mode** that applies animated, colorful visual effects. This mode is not part of the required assignment but showcases creative use of CSS animations and conditional theming.


## Features

### Core Requirements
- Toggle between **Light Mode** and **Dark Mode**
- Smooth theme transitions
- CSS variables for easy color management
- Accessible color contrast
- Responsive layout

### Bonus Feature (Optional)
- **Disco Mode** with animated background effects  
  *(This is an extra feature and does not affect the required functionality.)*

---

## How It Works
1. The app stores the current theme in React state (`"light"`, `"dark"`, or `"disco"`).
2. When the user clicks a toggle button, the theme state updates.
3. The `<body>` element receives a class based on the selected theme.
4. CSS variables (`--bg`, `--text`) update the UI colors.
5. Disco Mode applies additional CSS animations and gradients.

---
## Test Cases

### Normal Test Cases
1. App loads in default theme
Input: Open the app
Expected: Light Mode (or whichever default is set) loads correctly

2. Toggle switches theme
Input: Click the toggle button
Expected: Light → Dark → Light transitions correctly

3. UI updates instantly
Input: Switch themes repeatedly
Expected: Background and text colors update with no delay or errors

### Edge Cases
1. Rapid clicking
Input: Click the toggle button many times quickly
Expected: App does not crash; final theme matches last click

2. Missing CSS variable
Input: Remove a CSS variable (e.g., --bg)
Expected: Browser falls back to default styles; app remains readable

3. Local storage mismatch (if implemented)
Input: Stored theme is different from default
Expected: App resolves to stored theme without flashing incorrect colors

### Bonus Test Cases (Disco Mode)
1. Disco Mode activates
Input: Click “Disco Mode”
Expected: Animated background and effects appear

2. Disco Mode deactivates
Input: Switch back to Light or Dark Mode
Expected: App returns to normal theme with no leftover animations

3. Disco Mode under rapid bass updates (if using audio)
Expected: No lag or visual glitches