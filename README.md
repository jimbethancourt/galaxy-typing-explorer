# 🚀 Galactic Typing Explorer

A fun and educational typing game designed for second graders to learn keyboard skills through an engaging space adventure! This interactive web application helps children practice typing with different keyboard rows and simple words while providing instant visual feedback.

## ✨ Features

- **4 Progressive Levels**
  - 🔤 **Home Row**: Practice letters f, j, d, k, s, l, a, ;
  - ✨ **Top Row**: Master q, w, e, r, t, y, u, i, o, p
  - 🌑 **Bottom Row**: Learn z, x, c, v, b, n, m
  - 🪐 **Short Words**: Type easy 3-4 letter words

- **Interactive Features**
  - Animated star background for space theme
  - Visual keyboard with real-time highlighting
  - Instant feedback on correct/incorrect keystrokes
  - Score tracking and performance statistics
  - WPM (Words Per Minute) and accuracy calculation

- **Kid-Friendly Design**
  - Colorful and engaging UI
  - Large, readable fonts
  - Smooth animations and transitions
  - Encouraging success messages

## 🎮 Live Demo

Visit the live application: [Galactic Typing Explorer on GitHub Pages](https://yourusername.github.io/galaxy-typing-explorer/)

## 🛠️ Technologies Used

- **Pure JavaScript** (ES6+ modules)
- **HTML5 & CSS3** (with Canvas API for animations)
- **Vite** (Build tool and dev server)
- **Vitest** (Unit testing framework)
- **jsdom** (DOM testing environment)

## 📦 Usage

### Option 1: Open Directly in Browser (No Server Required)

**Simply double-click `index.html` to open it in your browser!**

The application works directly from the file system - no installation or server needed.

### Option 2: Development with Vite (For Development/Testing)

**Prerequisites:**
- Node.js (v18 or higher)
- npm (comes with Node.js)

**Setup:**

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/galaxy-typing-explorer.git
   cd galaxy-typing-explorer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## 🧪 Testing

The project includes comprehensive unit tests for all game logic functions.

### Run Tests

```bash
# Run tests in watch mode
npm test

# Run tests once
npm test -- --run

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

### Test Coverage

The `gameLogic.js` module has extensive test coverage including:
- Level configuration validation
- Random character/word selection
- Input validation and checking
- Score and statistics calculation
- State management functions
- WPM and accuracy calculations

## 🚀 Deployment

### GitHub Pages

This application is configured for automatic deployment to GitHub Pages.

**Automatic Deployment:**

1. Push your code to the `main` branch
2. GitHub Actions will automatically:
   - Install dependencies
   - Run all tests
   - Build the production bundle
   - Deploy to GitHub Pages

**Manual Build:**

```bash
# Build for production
npm run build

# Preview the production build locally
npm run preview
```

The built files will be in the `dist` directory.

### Static Hosting (Any Platform)

Since the application works without a build step, you can deploy it to any static hosting service:

1. Upload `index.html`, `main.js`, `style.css`, and `assets/` folder
2. No build process required
3. Works on Netlify, Vercel, GitHub Pages, or any web server

### GitHub Pages Setup

1. Go to your repository settings
2. Navigate to **Pages** section
3. Under **Source**, select **GitHub Actions**
4. Push to main branch to trigger deployment

## 📁 Project Structure

```
galaxy-typing-explorer/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions deployment workflow
├── test/
│   ├── setup.js                # Test environment setup
│   ├── gameLogic.test.js       # Comprehensive unit tests
│   └── dom.test.js             # DOM integration tests
├── assets/                      # Static assets (images, etc.)
├── gameLogic.js                # Pure game logic module (for tests only)
├── main.js                     # Complete game code (works in browser)
├── index.html                  # Main HTML file
├── style.css                   # Styles and animations
├── vite.config.js              # Vite configuration
├── package.json                # Dependencies and scripts
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

**Note on Architecture:**
- `main.js` contains all game logic and works directly in browsers (no modules)
- `gameLogic.js` is a module version used only for unit testing
- Both files are maintained separately for clean testing while keeping browser compatibility

## 🎯 How to Play

1. Click **Start Mission** on the welcome screen
2. Choose a level based on difficulty
3. Type the characters or words shown on screen
4. Watch the virtual keyboard for hints
5. Reach 100 points to complete the level
6. View your WPM and accuracy statistics

## 🧩 Architecture

### Separation of Concerns

- **`gameLogic.js`**: Contains pure functions for game logic, fully testable without DOM
  - Level management
  - Random selection algorithms
  - Input validation
  - Score calculations
  - State transitions

- **`main.js`**: Handles DOM manipulation and user interactions
  - Event listeners
  - Screen transitions
  - Visual feedback
  - Canvas animations

This separation allows for:
- Easy unit testing of game logic
- Better code organization
- Improved maintainability
- Reusability of game logic

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Write tests for your changes
4. Ensure all tests pass (`npm test`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 🎨 Credits

- Fonts: [Google Fonts](https://fonts.google.com/) (Fredoka, Outfit)
- Built with ❤️ for young learners

## 🐛 Known Issues

- None at the moment! Report issues on GitHub.

## 📧 Support

If you have questions or need help, please open an issue on GitHub.

---

**Happy Typing! 🚀✨**
