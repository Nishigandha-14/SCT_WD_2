# 📚 Technical Documentation - Stopwatch Web Application

## Table of Contents
1. [Overview](#overview)
2. [Architecture](#architecture)
3. [File Structure](#file-structure)
4. [HTML Documentation](#html-documentation)
5. [CSS Documentation](#css-documentation)
6. [JavaScript Documentation](#javascript-documentation)
7. [Features Implementation](#features-implementation)
8. [Browser APIs Used](#browser-apis-used)

---

## Overview

This is a fully functional stopwatch web application built with vanilla HTML, CSS, and JavaScript. The application features accurate time measurement, lap recording, theme toggling, and keyboard shortcuts.

### Project Information
- **Project Code**: SCT_WD_2
- **Organization**: SkillCraft Technology
- **Type**: Internship Assignment
- **Technology Stack**: HTML5, CSS3, Vanilla JavaScript

---

## Architecture

### Design Pattern
The application follows a simple procedural programming approach with:
- **Global State Management**: Time tracking variables in global scope
- **Event-Driven Architecture**: DOM events and keyboard listeners
- **Persistent Storage**: localStorage for theme preferences

### Data Flow
```
User Input → Event Handlers → State Update → DOM Update
                ↓
         LocalStorage (Theme)
```

---

## File Structure

### 1. `index.html`
Main stopwatch interface page.

**Key Elements:**
- Navbar with theme toggle
- Stopwatch display (HH:MM:SS.mmm)
- Control buttons (Start, Pause, Reset, Lap)
- Lap times list container
- Keyboard shortcuts hint

### 2. `home.html`
Landing page with project introduction.

**Key Elements:**
- Navbar
- Welcome card with project description
- CTA button to navigate to stopwatch
- Gradient background effect

### 3. `script.js`
Core application logic.

**Components:**
- Time tracking functions
- Event handlers
- Theme management
- Keyboard shortcuts

### 4. `style.css`
Complete styling and theme definitions.

**Components:**
- CSS custom properties (theme variables)
- Responsive layout
- Animations and transitions
- Dark/Light mode styles

---

## HTML Documentation

### Common Structure

Both HTML files share:
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    - UTF-8 charset
    - Viewport meta tag for responsive design
    - Title
    - CSS link
  </head>
  <body>
    - Navigation bar
    - Main content
    - Script inclusion
  </body>
</html>
```

### Navigation Component

```html
<nav class="navbar">
  <div class="logo glow">Stopwatch App</div>
  <ul class="nav-links">
    <li><a href="home.html">Home</a></li>
  </ul>
  <button id="modeToggle" class="theme-btn">🌙</button>
</nav>
```

**Classes:**
- `navbar`: Main container with fixed positioning
- `logo`: Brand name with glow effect
- `nav-links`: Navigation menu items
- `theme-btn`: Theme toggle button

### Stopwatch Component (`index.html`)

```html
<div class="stopwatch glow-box">
  <h1 class="glow">Stopwatch</h1>
  <div id="display">00:00:00.000</div>
  <div class="controls">
    <button onclick="start()">Start</button>
    <button onclick="pause()">Pause</button>
    <button onclick="reset()">Reset</button>
    <button onclick="lap()">Lap</button>
  </div>
  <ul id="laps"></ul>
  <p class="hint">Shortcuts: <b>S</b> Start | <b>P</b> Pause | ...</p>
</div>
```

**IDs:**
- `display`: Shows current time
- `laps`: Container for lap time list items

---

## CSS Documentation

### Custom Properties (CSS Variables)

#### Dark Theme (Default)
```css
:root {
  --bg: #0b0b0b;         /* Background color */
  --text: #ffffff;        /* Text color */
  --card: #111;           /* Card background */
  --accent: #4facfe;      /* Accent/brand color */
}
```

#### Light Theme
```css
.light {
  --bg: #f5f7fa;          /* Light background */
  --text: #111;           /* Dark text */
  --card: #ffffff;        /* White card */
  /* --accent remains same */
}
```

### Layout Components

#### 1. Navbar
```css
.navbar {
  position: fixed;        /* Stays at top */
  top: 0;
  width: 100%;
  padding: 16px 40px;
  display: flex;          /* Horizontal layout */
  justify-content: space-between;
  align-items: center;
  background: var(--card);
  box-shadow: 0 4px 20px rgba(0,0,0,0.4);
  z-index: 1000;         /* Above other content */
}
```

#### 2. Stopwatch Container
```css
.stopwatch {
  margin: 140px auto;     /* Space from navbar */
  max-width: 420px;
  background: var(--card);
  padding: 30px;
  border-radius: 16px;
  text-align: center;
}
```

#### 3. Display
```css
#display {
  font-size: 36px;
  margin: 20px 0;
  /* Inherits text color from body */
}
```

### Visual Effects

#### Glow Effect
```css
.glow {
  text-shadow: 0 0 8px var(--accent), 0 0 16px var(--accent);
}

.glow-box {
  box-shadow: 0 0 30px rgba(79,172,254,0.6);
}

.glow-box:hover {
  box-shadow: 0 0 50px rgba(79,172,254,0.9);
  transform: translateY(-5px);
}
```

#### Button Transitions
```css
.controls button:hover {
  transform: scale(1.08);   /* Grows on hover */
  background: #fff;
  color: var(--accent);
}
```

### Responsive Design

The design is mobile-friendly through:
- Percentage-based widths
- `max-width` constraints
- Flexible padding
- Viewport meta tag in HTML

---

## JavaScript Documentation

### Global Variables

```javascript
let startTime = 0;    // Timestamp when timer started
let elapsed = 0;      // Total elapsed milliseconds
let timer = null;     // setInterval reference
```

### Core Functions

#### 1. `format(time)`
Converts milliseconds to HH:MM:SS.mmm format.

**Parameters:**
- `time` (number): Time in milliseconds

**Returns:**
- String: Formatted time string

**Algorithm:**
```javascript
1. Extract milliseconds: time % 1000
2. Extract seconds: Math.floor(time / 1000) % 60
3. Extract minutes: Math.floor(time / 60000) % 60
4. Extract hours: Math.floor(time / 3600000)
5. Pad each with zeros and concatenate
```

#### 2. `update()`
Updates the display with current elapsed time.

**Called by:** `setInterval` (every 10ms when running)

**Logic:**
```javascript
currentTime = elapsed + (Date.now() - startTime)
display.textContent = format(currentTime)
```

#### 3. `start()`
Starts the stopwatch.

**Logic:**
```javascript
if (!timer) {
  startTime = Date.now()           // Record start time
  timer = setInterval(update, 10)  // Update every 10ms
}
```

**Note:** Does nothing if already running (prevents multiple intervals)

#### 4. `pause()`
Pauses the stopwatch.

**Logic:**
```javascript
if (timer) {
  elapsed += Date.now() - startTime  // Save elapsed time
  clearInterval(timer)                // Stop updates
  timer = null                        // Mark as paused
}
```

#### 5. `reset()`
Resets stopwatch to initial state.

**Logic:**
```javascript
clearInterval(timer)           // Stop timer
timer = null
elapsed = 0                    // Clear elapsed time
display = "00:00:00.000"       // Reset display
laps = ""                      // Clear lap list
```

#### 6. `lap()`
Records current time as a lap.

**Logic:**
```javascript
if (timer) {                          // Only if running
  const li = document.createElement("li")
  li.textContent = format(elapsed + Date.now() - startTime)
  laps.appendChild(li)
}
```

### Event Handling

#### Keyboard Shortcuts
```javascript
document.addEventListener("keydown", e => {
  const key = e.key.toLowerCase()
  if (key === "s") start()
  if (key === "p") pause()
  if (key === "r") reset()
  if (key === "l") lap()
})
```

**Features:**
- Case-insensitive (converts to lowercase)
- Works from anywhere in the document
- No special modifiers required

#### Theme Toggle
```javascript
toggle.addEventListener("click", () => {
  document.body.classList.toggle("light")
  const isLight = document.body.classList.contains("light")
  toggle.textContent = isLight ? "🌞" : "🌙"
  localStorage.setItem("theme", isLight ? "light" : "dark")
})
```

### LocalStorage Integration

#### Save Theme
```javascript
localStorage.setItem("theme", "light" | "dark")
```

#### Load Theme
```javascript
const savedTheme = localStorage.getItem("theme")
if (savedTheme === "light") {
  document.body.classList.add("light")
  toggle.textContent = "🌞"
}
```

---

## Features Implementation

### 1. Accurate Timing

**Approach:** Using `Date.now()` for precision

**Why not `setInterval` alone?**
- `setInterval` can drift over time
- Not guaranteed to fire at exact intervals
- `Date.now()` provides actual system time

**Implementation:**
```
Display Time = elapsed + (Date.now() - startTime)
```

This ensures accuracy regardless of interval timing.

### 2. Lap Recording

**Data Structure:** DOM elements (dynamic `<li>` creation)

**Why not array?**
- No need for data manipulation
- Direct visual representation
- Simplifies reset operation

**Limitation:** Laps only work when running (intentional design)

### 3. Theme Persistence

**Storage:** Browser localStorage

**Key:** `"theme"`

**Values:** `"light"` or `"dark"`

**Flow:**
```
Page Load → Check localStorage → Apply theme class → Update button
Theme Toggle → Toggle class → Update localStorage → Update button
```

### 4. Keyboard Shortcuts

**Implementation:** Single `keydown` event listener

**Benefits:**
- Works from any page element
- No need to focus specific elements
- Case-insensitive for user convenience

---

## Browser APIs Used

### 1. DOM API
- `document.getElementById()`: Element selection
- `document.createElement()`: Dynamic element creation
- `element.classList`: Class manipulation
- `element.textContent`: Text updates
- `element.appendChild()`: DOM insertion

### 2. Timing API
- `Date.now()`: High-resolution timestamps
- `setInterval()`: Periodic updates
- `clearInterval()`: Stop updates

### 3. Event API
- `addEventListener()`: Event handling
- `KeyboardEvent`: Keyboard input detection

### 4. Web Storage API
- `localStorage.setItem()`: Save data
- `localStorage.getItem()`: Retrieve data

### 5. Math API
- `Math.floor()`: Integer conversion
- `String.padStart()`: Zero-padding

---

## Performance Considerations

### 1. Update Interval
- **Current:** 10ms (100 updates/second)
- **Pros:** Smooth millisecond display
- **Cons:** Higher CPU usage
- **Alternative:** 16ms (60fps) for battery savings

### 2. Event Listeners
- Single keyboard listener for all shortcuts
- Event delegation where applicable
- Proper cleanup (though not needed in this SPA)

### 3. DOM Updates
- Direct `textContent` manipulation (fast)
- No innerHTML parsing overhead
- Minimal reflow/repaint

---

## Security Considerations

### 1. No User Input Processing
- No XSS vulnerability
- No SQL injection risk
- No server communication

### 2. LocalStorage
- Only stores theme preference
- No sensitive data
- Limited to 5-10MB (browser dependent)

### 3. Inline Event Handlers
- Used for simplicity in small app
- For larger apps, prefer `addEventListener`

---

## Testing Checklist

### Functional Testing
- [ ] Start button initiates timing
- [ ] Pause button stops timing without reset
- [ ] Reset button clears time and laps
- [ ] Lap button records current time
- [ ] Keyboard shortcuts work for all functions
- [ ] Theme toggle switches colors
- [ ] Theme persists after reload
- [ ] Time display is accurate
- [ ] Multiple start clicks don't break timer

### Browser Testing
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile browsers

### Accessibility Testing
- [ ] Keyboard navigation
- [ ] Sufficient color contrast
- [ ] Readable font sizes
- [ ] No flashing elements (seizure risk)

---

## Troubleshooting

### Issue: Timer not starting
**Cause:** JavaScript not loaded  
**Solution:** Check script.js path in HTML

### Issue: Theme not persisting
**Cause:** localStorage disabled  
**Solution:** Enable cookies/storage in browser

### Issue: Keyboard shortcuts not working
**Cause:** Another element has focus with keydown handler  
**Solution:** Event listener is on document, should work globally

### Issue: Lap times not appearing
**Cause:** Stopwatch not running  
**Solution:** Laps only work while timer is active

---

## Code Quality

### Best Practices Used
✅ Semantic HTML5 elements  
✅ CSS custom properties for theming  
✅ Consistent naming conventions  
✅ Comments for clarity  
✅ Separation of concerns (HTML/CSS/JS)  
✅ Mobile-responsive design  
✅ Accessibility considerations  

### Potential Improvements
- Add JSDoc comments for functions
- Use ES6 modules for better organization
- Add unit tests for timing functions
- Implement error handling for localStorage
- Add ARIA labels for screen readers

---

## Changelog

### Version 1.0 (Current)
- Initial release
- Core stopwatch functionality
- Dark/Light mode toggle
- Keyboard shortcuts
- Lap recording
- Theme persistence

---

## Glossary

**Elapsed Time**: Total time that has passed since the stopwatch started, excluding paused periods

**Lap Time**: A snapshot of the current elapsed time at a specific moment

**Theme**: The color scheme (dark or light) applied to the interface

**localStorage**: Browser storage that persists data across sessions

**setInterval**: JavaScript function that repeatedly executes code at specified intervals

**Event Listener**: Function that waits for and responds to user interactions

---

**Document Last Updated**: January 22, 2026  
**Author**: Nandini  
**Project**: SCT_WD_2 - SkillCraft Technology Internship
