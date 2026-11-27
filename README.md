# Codeforces LeetCode Theme 🚀

> Transforms **Codeforces** into a modern, sleek **LeetCode-inspired interface** featuring a full **split-screen IDE workspace**, live timer, custom testcase runner, distraction-free problem solving, and an authentic LeetCode Dark palette.

<p align="center">
  <a href="https://github.com/abhi-og/codeforces-leetcode-theme/archive/refs/heads/main.zip">
    <img src="https://img.shields.io/badge/⬇️%20Download%20Extension-ZIP%20Archive-FFA116?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Download Extension (.zip)" height="44">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Chrome-Extension-orange?logo=googlechrome&logoColor=white" alt="Chrome Extension">
  <img src="https://img.shields.io/badge/Manifest-V3-blue" alt="Manifest V3">
  <img src="https://img.shields.io/badge/Theme-LeetCode%20Dark-282828?logo=leetcode" alt="LeetCode Dark">
  <img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License">
</p>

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

## 📥 How to Download & Install

### Step 1: Download the Extension
Click the button below to download the extension:

<p>
  <a href="https://github.com/abhi-og/codeforces-leetcode-theme/archive/refs/heads/main.zip">
    <img src="https://img.shields.io/badge/⬇️%20Download%20codeforces--leetcode--theme.zip-FFA116?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Download .zip">
  </a>
</p>

*Extract (unzip) the downloaded `.zip` file on your computer.*

---

### Step 2: Load Extension in Chrome

1. **Open Chrome** (or Brave, Edge, Arc).
2. Navigate to **Extensions**:
   - Type `chrome://extensions/` in the address bar and press **Enter**
   - *(or click the 3 dots (top right) ➔ **Extensions** ➔ **Manage Extensions**)*
3. Turn **ON** **Developer mode**:
   - Toggle switch located at the **top-right corner** of the page.
4. Click **Load unpacked**:
   - Button located at the **top-left corner**.
5. **Select the extracted folder** (`codeforces-leetcode-theme-main` or `Codeforces theme extension`).
6. **Done!** 🎉 Pin the extension to your toolbar, refresh [codeforces.com](https://codeforces.com), and start practicing!

*(Alternative for developers: `git clone https://github.com/abhi-og/codeforces-leetcode-theme.git`)*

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

## 📄 License

Distributed under the MIT License.
