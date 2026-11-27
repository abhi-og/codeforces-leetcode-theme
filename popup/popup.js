/**
 * Codeforces LeetCode Theme - Popup Script
 * Handles user settings, storage persistence, and tab synchronization.
 */

document.addEventListener('DOMContentLoaded', async () => {
  const themeSelect = document.getElementById('theme-select');
  const zenToggle = document.getElementById('zen-toggle');
  const testcasesToggle = document.getElementById('testcases-toggle');
  const badgesToggle = document.getElementById('badges-toggle');
  const fontToggle = document.getElementById('font-toggle');
  const saveStatus = document.getElementById('save-status');

  const DEFAULTS = {
    theme: 'dark',
    zenMode: false,
    enhanceTestcases: true,
    difficultyBadges: true,
    modernFont: true
  };

  // Load existing settings using async/await
  try {
    const config = await chrome.storage.sync.get(DEFAULTS);
    themeSelect.value = config.theme || 'dark';
    zenToggle.checked = Boolean(config.zenMode);
    testcasesToggle.checked = Boolean(config.enhanceTestcases);
    badgesToggle.checked = Boolean(config.difficultyBadges);
    fontToggle.checked = Boolean(config.modernFont);
  } catch (error) {
    console.error('Failed to load settings:', error);
  }

  // Save helper function
  async function saveSettings() {
    const newConfig = {
      theme: themeSelect.value,
      zenMode: zenToggle.checked,
      enhanceTestcases: testcasesToggle.checked,
      difficultyBadges: badgesToggle.checked,
      modernFont: fontToggle.checked
    };

    try {
      await chrome.storage.sync.set(newConfig);
      flashSaveStatus();
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  }

  function flashSaveStatus() {
    saveStatus.textContent = 'Settings updated!';
    saveStatus.style.color = '#00b8a3'; // LeetCode easy green
    setTimeout(() => {
      saveStatus.textContent = 'Settings saved automatically';
      saveStatus.style.color = '';
    }, 1500);
  }

  // Attach event listeners
  themeSelect.addEventListener('change', saveSettings);
  zenToggle.addEventListener('change', saveSettings);
  testcasesToggle.addEventListener('change', saveSettings);
  badgesToggle.addEventListener('change', saveSettings);
  fontToggle.addEventListener('change', saveSettings);
});
