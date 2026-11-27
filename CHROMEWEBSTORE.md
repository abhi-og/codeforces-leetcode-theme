# Chrome Web Store Listing — Codeforces LeetCode Theme

> Last Updated: 2026-11-27

## Store Listing

**Extension Name** [REQUIRED]
Codeforces LeetCode Theme

**Short Description** [REQUIRED]
Transforms Codeforces into a sleek LeetCode-inspired interface with dark mode, clean typography, and redesigned problem pages.

**Detailed Description** [REQUIRED]
Love practicing competitive programming on Codeforces, but wish it had the sleek, modern aesthetic and comfortable dark mode of LeetCode?

Codeforces LeetCode Theme completely redesigns Codeforces into a modern, distraction-free environment inspired by LeetCode's design language.

Key Features:
- Iconic LeetCode Dark Mode: Replaces harsh white backgrounds with LeetCode's signature dark gray palette, designed to reduce eye strain during long coding sessions.
- Clean Problem Statement View: Formats problem titles, time/memory limits, and constraints into sleek badges.
- LeetCode-Style Example Cards: Redesigns input/output sample tests into distinct "Example 1", "Example 2" cards with one-click copy buttons for rapid testing.
- LeetCode Difficulty Badges: Maps Codeforces problem ratings into familiar Easy (green), Medium (amber), and Hard (red) pills on tag boxes and problemset tables.
- Distraction-Free Zen Mode: Expand problem statements to full width and collapse sidebars with a single click in the problem header.
- High-Contrast Rating Handles: Preserves Codeforces user handle colors with tuned contrast for dark backgrounds.
- Clean Modern Typography: Upgrades legacy fonts to modern system sans-serif typography with comfortable line height and paragraph spacing.
- Instant Customization: Configure theme mode, zen view, and test case cards through an intuitive popup menu.

How to use:
1. Install the extension.
2. Visit any problem or contest page on codeforces.com.
3. The LeetCode theme applies automatically. Click the extension icon in your browser toolbar to adjust settings or toggle between Dark and Light mode.

Privacy Note:
This extension operates 100% locally on your computer. It never collects, tracks, or transmits any personal data, submissions, or browsing activity.

Support:
Submit questions or suggestions through our GitHub repository.

**Category** [REQUIRED]
Developer Tools

**Single Purpose** [REQUIRED]
Restyles Codeforces pages with a LeetCode-inspired dark theme, clean typography, and streamlined problem views.

**Primary Language** [REQUIRED]
English

---

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready | `icons/icon-128.png` |
| Screenshot 1 [REQUIRED] | 1280×800 | ⬜ Pending | Problem view with LeetCode dark theme and sample test cards |
| Screenshot 2 [RECOMMENDED] | 1280×800 | ⬜ Pending | Problemset table with LeetCode difficulty badges |
| Screenshot 3 [RECOMMENDED] | 1280×800 | ⬜ Pending | Extension popup with theme and Zen mode settings |
| Small Promo Tile [RECOMMENDED] | 440×280 | ⬜ Pending | Promo banner |

---

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| `storage` | permissions | Saves user preferences (dark/light theme toggle, zen mode, and font settings) locally across browser sessions. |
| `*://codeforces.com/*` | host_permissions | Injects LeetCode-inspired CSS and formats problem test cases directly on Codeforces problem and contest pages. |
| `*://*.codeforces.com/*` | host_permissions | Ensures theme styling works across Codeforces subdomains (e.g. m1.codeforces.com, mirrors). |
| `*://codeforces.net/*` | host_permissions | Applies theme styling when Codeforces loads through codeforces.net mirrors or assets. |
| `*://*.codeforces.net/*` | host_permissions | Covers any codeforces.net subdomains. |

---

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** No

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

---

## Privacy Policy

**Privacy Policy URL** [REQUIRED]
`https://github.com/your-username/codeforces-leetcode-theme/blob/main/PRIVACY.md`

Summary: Codeforces LeetCode Theme does not collect, log, transmit, or share any personal information or browsing history. All settings are stored locally in the user's browser using `chrome.storage.sync`.

---

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 1.0.0 | 2026-11-27 | Initial release: LeetCode Dark Theme, example testcase cards with one-click copy, difficulty badges, and Zen mode. | Draft |
