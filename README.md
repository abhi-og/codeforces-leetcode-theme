# Codeforces LeetCode Theme 🚀

> Transforms **Codeforces** into a modern, sleek **LeetCode-inspired interface** featuring a full **split-screen IDE workspace**, live timer, custom testcase runner, distraction-free problem solving, and an authentic LeetCode Dark palette.

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-orange?logo=googlechrome&logoColor=white)
![Manifest](https://img.shields.io/badge/Manifest-V3-blue)
![Theme](https://img.shields.io/badge/Theme-LeetCode%20Dark-282828?logo=leetcode)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📸 Screenshots & Previews

### 1. Dynamic Split-Screen IDE Workspace (Problem Pages)
Transform any Codeforces problem page into LeetCode's iconic side-by-side workspace with Description on the left, code editor on the top right, and sample testcases/results on the bottom right.

![Problem Workspace Preview](assets/preview-workspace.jpg)

### 2. LeetCode Problemset Navigation
Clean navigation with single-line LeetCode pill buttons, difficulty filters, and search with instant visual feedback.

![Problemset Preview](assets/preview-problemset.jpg)

### 3. Profile & Community Pages
Modernized dark theme with high-contrast typography, styled widgets, and rating charts.

![Profile Preview](assets/preview-profile.jpg)

---

## ✨ Features

- 🌓 **Authentic LeetCode Dark Theme**: Complete dark palette (`#1a1a1a` body, `#282828` cards, `#ffa116` accent) across all of Codeforces.
- 💻 **Split-Screen IDE Workspace**:
  - **Left Panel**: Problem description, time & memory limits, difficulty badges, topics, and sample testcases.
  - **Right Panel (Top)**: Code editor with line numbers, syntax-ready font, language selector (C++, Python, Java, Rust, Go), auto-save, and reset code button.
  - **Right Panel (Bottom)**: Testcase & Test Result tabs to test custom inputs against sample cases.
- ⏱️ **Live Stopwatch Timer**: Practice under real interview / contest conditions with the top-bar timer.
- 🚀 **1-Click Run & Submit**: Test code locally against problem sample cases or submit directly to Codeforces.
- 🏷️ **LeetCode Difficulty Pills**: Automatically maps Codeforces numerical ratings to **Easy** (< 1300, `#00b8a3`), **Medium** (1300–1899, `#ffc01e`), and **Hard** (≥ 1900, `#ff375f`).
- 🔍 **Search Question Box**: LeetCode-style search box with magnifying glass icon and instant focus glow.
- 📐 **Full MathJax & Formula Support**: Formulas and math symbols render crisply with high contrast.
- 🎛️ **Quick Toggle**: Seamlessly switch back to Codeforces "Classic View" anytime with a single click.

---

## 📥 Installation (Load Unpacked in Chrome)

1. **Clone or Download this repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/codeforces-leetcode-theme.git
   ```
2. Open your Chromium browser (**Google Chrome**, **Brave**, **Microsoft Edge**, or **Arc**).
3. Navigate to the Extensions manager:
   - In Chrome / Brave: `chrome://extensions/`
   - In Edge: `edge://extensions/`
4. Turn **ON** the **"Developer mode"** toggle (top-right corner).
5. Click the **"Load unpacked"** button (top-left).
6. Select this repository's folder:
   ```
   codeforces-leetcode-theme
   ```
7. Pin the extension to your toolbar, open [codeforces.com](https://codeforces.com), and enjoy! 🎉

---

## 📂 Project Structure

```
codeforces-leetcode-theme/
├── manifest.json            # Manifest V3 extension configuration
├── assets/                  # Screenshot previews for GitHub README
│   ├── preview-workspace.jpg
│   ├── preview-problemset.jpg
│   └── preview-profile.jpg
├── icons/                   # Extension icons (16px, 48px, 128px)
│   ├── icon-16.png
│   ├── icon-48.png
│   └── icon-128.png
├── styles/
│   └── leetcode-theme.css   # Full LeetCode Dark design system & workspace CSS
├── scripts/
│   └── content.js           # Split-screen workspace, editor, timer, test runner
├── popup/
│   ├── popup.html           # Settings popup interface
│   ├── popup.css            # Popup styling
│   └── popup.js             # Extension preferences management
├── .gitignore               # System & editor ignore rules
├── LICENSE                  # MIT License
└── README.md                # Project documentation
```

---

## 🛠️ Supported Languages (Editor)

- **C++20 (GCC 13)**
- **Python 3 (3.8.10)**
- **PyPy 3 (7.3)**
- **Java 21**
- **Rust 1.75**
- **Go 1.22**

Code typed in the editor is automatically saved to local storage so you never lose your progress when navigating.

---

## 🤝 Contributing

Contributions, feature suggestions, and bug reports are welcome!
Feel free to open an issue or submit a pull request.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more information.
