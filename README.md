# ⏱️ Stopwatch Web Application

An interactive, feature-rich stopwatch web application with a modern UI, dark/light mode toggle, keyboard shortcuts, and lap recording functionality.

## 🎯 Features

- **Accurate Timing**: Measures time with millisecond precision (HH:MM:SS.mmm format)
- **Lap Recording**: Track and display multiple lap times
- **Dark/Light Mode**: Toggle between dark and light themes with persistent storage
- **Keyboard Shortcuts**: Quick access to all functions without touching the mouse
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Glowing UI Effects**: Beautiful hover effects and text glow animations
- **User-Friendly Controls**: Intuitive Start, Pause, Reset, and Lap buttons

## 🚀 Demo

### Pages
1. **Home Page** (`home.html`) - Welcome page with project introduction
2. **Stopwatch Page** (`index.html`) - Main stopwatch interface

## 📋 Prerequisites

No special requirements! Just a modern web browser that supports:
- HTML5
- CSS3 (CSS Custom Properties)
- JavaScript ES6+
- LocalStorage API

## 🛠️ Installation & Setup

1. **Clone or Download** the project:
   ```bash
   git clone <repository-url>
   cd SCT_WD_2
   ```

2. **Open in Browser**:
   - Simply open `home.html` in your web browser
   - Or open `index.html` directly to access the stopwatch

3. **Optional - Local Server**:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve
   ```
   Then navigate to `http://localhost:8000`

## 📖 Usage

### Basic Operations

1. **Start**: Click the "Start" button or press `S` key
2. **Pause**: Click the "Pause" button or press `P` key
3. **Reset**: Click the "Reset" button or press `R` key
4. **Lap**: Click the "Lap" button or press `L` key (only while running)

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `S` | Start the stopwatch |
| `P` | Pause the stopwatch |
| `R` | Reset to 00:00:00.000 |
| `L` | Record current lap time |

### Theme Toggle

- Click the 🌙/🌞 button in the navbar to switch between dark and light modes
- Your theme preference is saved automatically using localStorage

## 📁 Project Structure

```
SCT_WD_2/
│
├── index.html          # Main stopwatch page
├── home.html           # Welcome/landing page
├── script.js           # Core stopwatch logic & event handlers
├── style.css           # All styling and theme definitions
├── README.md           # This file
└── DOCUMENTATION.md    # Detailed technical documentation
```

## 🎨 Tech Stack

- **HTML5**: Semantic markup structure
- **CSS3**: Custom properties, flexbox, transitions, animations
- **Vanilla JavaScript**: No frameworks or libraries required

## 💡 Key Features Explained

### Time Formatting
The stopwatch displays time in `HH:MM:SS.mmm` format:
- Hours: 00-99
- Minutes: 00-59
- Seconds: 00-59
- Milliseconds: 000-999

### Lap Recording
- Lap times are recorded only when the stopwatch is running
- Each lap shows the total elapsed time at that moment
- Laps are displayed as a list below the controls
- All laps are cleared when reset is clicked

### Theme Persistence
- Theme choice is stored in browser localStorage
- Automatically loads your preferred theme on page reload
- Separate setting per browser/device

## 🎯 Browser Compatibility

Tested and working on:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Opera 76+

## 👩‍💻 Author

**Nandini**  
Engineering Student at St. Francis Institute of Technology  
Frontend Developer

## 📝 License

This project is created as part of an internship assignment at SkillCraft Technology.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to:
1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🐛 Known Issues

None at the moment! If you find any bugs, please report them.

## 🔮 Future Enhancements

Potential features for future versions:
- [ ] Sound notifications for lap recording
- [ ] Export lap times to CSV
- [ ] Multiple stopwatch instances
- [ ] Countdown timer mode
- [ ] Custom color themes
- [ ] Time history and statistics

## 📞 Support

For questions or support, please open an issue in the repository.

---

**Made with ❤️ by Nandini | SkillCraft Technology Internship Project**
