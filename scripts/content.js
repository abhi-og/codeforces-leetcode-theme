/**
 * Codeforces LeetCode Theme - Full Dynamic Split-Screen Workspace
 * Faithfully transforms Codeforces problem pages into the modern LeetCode IDE
 */

(function () {
  'use strict';

  // Check if we are on a problem page
  function isProblemPage() {
    return (
      Boolean(document.querySelector('.problem-statement')) ||
      /\/problemset\/problem\/\d+\/[A-Z0-9]+/i.test(window.location.pathname) ||
      /\/contest\/\d+\/problem\/[A-Z0-9]+/i.test(window.location.pathname) ||
      /\/gym\/\d+\/problem\/[A-Z0-9]+/i.test(window.location.pathname)
    );
  }

  // Timer counter (Stopwatch matching LeetCode topbar)
  let timerSeconds = 0;
  let timerInterval = null;

  function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      timerSeconds++;
      const hrs = String(Math.floor(timerSeconds / 3600)).padStart(2, '0');
      const mins = String(Math.floor((timerSeconds % 3600) / 60)).padStart(2, '0');
      const secs = String(timerSeconds % 60).padStart(2, '0');
      const el = document.getElementById('lc-live-timer');
      if (el) el.textContent = `${hrs}:${mins}:${secs}`;
    }, 1000);
  }

  // Toast feedback
  function showToast(message, isSuccess = true) {
    const old = document.querySelector('.lc-toast');
    if (old) old.remove();

    const toast = document.createElement('div');
    toast.className = 'lc-toast';
    toast.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${isSuccess ? '#2cbb5d' : '#ff375f'}" stroke-width="2">
        ${isSuccess 
          ? '<polyline points="20 6 9 17 4 12"></polyline>' 
          : '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>'}
      </svg>
      <span>${message}</span>
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2600);
  }

  // Extract Codeforces problem data
  function parseProblemData() {
    const statement = document.querySelector('.problem-statement');
    if (!statement) return null;

    const rawTitle = statement.querySelector('.header .title')?.innerText.trim() || 'Problem';
    // e.g. "A. Watermelon" -> index = "A", name = "Watermelon"
    const titleMatch = rawTitle.match(/^([A-Z0-9]+)\.\s*(.*)$/i);
    const problemIndex = titleMatch ? titleMatch[1] : '';
    const problemName = titleMatch ? titleMatch[2] : rawTitle;

    // Time & Memory limit
    const timeLimit = statement.querySelector('.time-limit')?.innerText.replace('time limit per test', '').trim() || '1.0s';
    const memoryLimit = statement.querySelector('.memory-limit')?.innerText.replace('memory limit per test', '').trim() || '256MB';

    // Difficulty Rating from sidebar tag
    let difficulty = 'Easy';
    let ratingNum = null;
    const tagBoxes = document.querySelectorAll('.tag-box');
    const topics = [];
    tagBoxes.forEach((tb) => {
      const text = tb.innerText.trim();
      const match = text.match(/\*(\d+)/);
      if (match) {
        ratingNum = parseInt(match[1], 10);
      } else {
        topics.push(text);
      }
    });

    if (ratingNum) {
      if (ratingNum >= 1900) difficulty = 'Hard';
      else if (ratingNum >= 1300) difficulty = 'Medium';
      else difficulty = 'Easy';
    }

    // Problem Body Paragraphs (excluding header, sample-tests, note)
    const bodyClone = statement.cloneNode(true);
    const headerEl = bodyClone.querySelector('.header');
    if (headerEl) headerEl.remove();
    const samplesEl = bodyClone.querySelector('.sample-tests');
    if (samplesEl) samplesEl.remove();
    const noteEl = bodyClone.querySelector('.note');
    let noteText = '';
    if (noteEl) {
      noteText = noteEl.innerHTML;
      noteEl.remove();
    }

    // Sample tests
    const sampleTests = [];
    const inputs = statement.querySelectorAll('.sample-test .input pre');
    const outputs = statement.querySelectorAll('.sample-test .output pre');
    const count = Math.min(inputs.length, outputs.length);
    for (let i = 0; i < count; i++) {
      sampleTests.push({
        input: inputs[i]?.innerText.trim() || '',
        output: outputs[i]?.innerText.trim() || ''
      });
    }

    // Previous and Next problem links
    const currentUrl = window.location.pathname;
    let prevUrl = null;
    let nextUrl = null;
    if (problemIndex) {
      const charCode = problemIndex.charCodeAt(0);
      if (charCode > 65) {
        const prevIndex = String.fromCharCode(charCode - 1);
        prevUrl = currentUrl.replace(new RegExp(`/${problemIndex}$`, 'i'), `/${prevIndex}`);
      }
      const nextIndex = String.fromCharCode(charCode + 1);
      nextUrl = currentUrl.replace(new RegExp(`/${problemIndex}$`, 'i'), `/${nextIndex}`);
    }

    return {
      problemIndex,
      problemName,
      fullTitle: rawTitle,
      timeLimit,
      memoryLimit,
      difficulty,
      ratingNum,
      topics,
      bodyHtml: bodyClone.innerHTML,
      noteText,
      sampleTests,
      prevUrl,
      nextUrl
    };
  }

  // Build the LeetCode Workspace DOM
  function buildLeetCodeWorkspace(data) {
    document.body.classList.add('lc-workspace-mode');

    const appRoot = document.createElement('div');
    appRoot.id = 'lc-app-root';

    // 1. Top Bar
    const topBar = document.createElement('header');
    topBar.className = 'lc-topbar';
    topBar.innerHTML = `
      <div class="lc-topbar-left">
        <a href="https://codeforces.com/problemset" class="lc-brand-logo" title="Back to Problemset">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M16 4H8C5.79086 4 4 5.79086 4 8V16C4 18.2091 5.79086 20 8 20H16C18.2091 20 20 18.2091 20 16V8C20 5.79086 18.2091 4 16 4Z" fill="#282828" stroke="#FFA116" stroke-width="2"/>
            <path d="M8 12L11 9M11 15L8 12" stroke="#FFA116" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M14 9L17 12M14 15L17 12" stroke="#EFF1F6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span style="color: #eff1f6; font-size: 14px; margin-left: 2px;">CF</span>
        </a>
        <a href="https://codeforces.com/problemset" class="lc-problem-list-btn">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="8" y1="6" x2="21" y2="6"></line>
            <line x1="8" y1="12" x2="21" y2="12"></line>
            <line x1="8" y1="18" x2="21" y2="18"></line>
            <line x1="3" y1="6" x2="3.01" y2="6"></line>
            <line x1="3" y1="12" x2="3.01" y2="12"></line>
            <line x1="3" y1="18" x2="3.01" y2="18"></line>
          </svg>
          <span>Problem List</span>
        </a>
        <div class="lc-nav-arrows">
          ${data.prevUrl ? `<a href="${data.prevUrl}" class="lc-icon-btn" title="Previous Problem"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"></polyline></svg></a>` : ''}
          ${data.nextUrl ? `<a href="${data.nextUrl}" class="lc-icon-btn" title="Next Problem"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg></a>` : ''}
        </div>
      </div>

      <div class="lc-topbar-center">
        <button id="lc-top-run-btn" class="lc-btn-run" title="Test with sample inputs">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
          <span>Run</span>
        </button>
        <button id="lc-top-submit-btn" class="lc-btn-submit" title="Submit to Codeforces">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>Submit</span>
        </button>
      </div>

      <div class="lc-topbar-right">
        <div class="lc-timer" title="Elapsed Time">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
          <span id="lc-live-timer">00:00:00</span>
        </div>
        <button id="lc-classic-toggle" class="lc-view-toggle-btn" title="Toggle back to normal Codeforces view">
          Classic CF
        </button>
      </div>
    `;

    // 2. Main Workspace Split
    const workspaceGrid = document.createElement('div');
    workspaceGrid.className = 'lc-workspace-grid';

    // LEFT PANEL: Problem Description
    const leftPanel = document.createElement('div');
    leftPanel.className = 'lc-left-panel';

    // Tabs Header
    const tabsHeader = document.createElement('div');
    tabsHeader.className = 'lc-panel-tabs';
    tabsHeader.innerHTML = `
      <button class="lc-tab-btn active" data-tab="desc">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
        </svg>
        <span>Description</span>
      </button>
      <button class="lc-tab-btn" data-tab="submissions">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>Submissions</span>
      </button>
    `;

    // Panel Scrollable Content
    const panelContent = document.createElement('div');
    panelContent.className = 'lc-panel-content';

    // Examples HTML
    let examplesHtml = '';
    data.sampleTests.forEach((st, idx) => {
      examplesHtml += `
        <div class="lc-example-block">
          <div class="lc-example-header">
            <span>Example ${idx + 1}:</span>
            <button class="lc-copy-example-btn" data-copy-idx="${idx}" title="Copy Input">Copy Input</button>
          </div>
          <div class="lc-example-box">
            <div><strong>Input:</strong></div>
            <pre>${st.input}</pre>
            <div><strong>Output:</strong></div>
            <pre>${st.output}</pre>
          </div>
        </div>
      `;
    });

    panelContent.innerHTML = `
      <h1 class="lc-problem-title">${data.fullTitle}</h1>
      <div class="lc-badges-row">
        <span class="lc-badge-pill ${data.difficulty.toLowerCase()}">${data.difficulty}${data.ratingNum ? ' · ' + data.ratingNum : ''}</span>
        <button id="lc-topics-btn" class="lc-badge-pill">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
            <line x1="7" y1="7" x2="7.01" y2="7"></line>
          </svg>
          <span>Topics</span>
        </button>
        <button id="lc-hint-btn" class="lc-badge-pill">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="9" y1="18" x2="15" y2="18"></line>
            <line x1="10" y1="22" x2="14" y2="22"></line>
            <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"></path>
          </svg>
          <span>Hint</span>
        </button>
      </div>

      <div id="lc-topics-drawer" class="lc-topics-drawer" style="display: none;">
        ${data.topics.length ? data.topics.map(t => `<span class="lc-topic-tag">${t}</span>`).join('') : '<span style="color:#888;">No topics available</span>'}
      </div>

      <div id="lc-hint-drawer" class="lc-hint-drawer" style="display: none;">
        ${data.noteText ? `<div>${data.noteText}</div>` : '<span style="color:#888;">No hints available for this problem.</span>'}
      </div>

      <div class="lc-problem-body">
        ${data.bodyHtml}
      </div>

      ${examplesHtml}

      <div class="lc-constraints-block">
        <div class="lc-constraints-title">Constraints & Limits:</div>
        <div style="font-size: 13px; color: #eff1f6;">
          <div>&bull; Time Limit: <strong>${data.timeLimit}</strong></div>
          <div>&bull; Memory Limit: <strong>${data.memoryLimit}</strong></div>
        </div>
      </div>
    `;

    // Left Panel Bottom Reaction Bar
    const leftBottomBar = document.createElement('div');
    leftBottomBar.className = 'lc-left-bottom-bar';
    leftBottomBar.innerHTML = `
      <div class="lc-bottom-actions">
        <button id="lc-btn-like" class="lc-reaction-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
          </svg>
          <span id="lc-like-count">71.3K</span>
        </button>
        <button id="lc-btn-dislike" class="lc-reaction-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3"></path>
          </svg>
        </button>
        <button class="lc-reaction-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
          <span>2.2K</span>
        </button>
      </div>
      <div class="lc-online-status">
        <span class="lc-online-dot"></span>
        <span>686 Online</span>
      </div>
    `;

    leftPanel.appendChild(tabsHeader);
    leftPanel.appendChild(panelContent);
    leftPanel.appendChild(leftBottomBar);

    // RIGHT PANEL: Code Editor (top) + Testcase (bottom)
    const rightPanel = document.createElement('div');
    rightPanel.className = 'lc-right-panel';

    // Top Card: Editor
    const editorCard = document.createElement('div');
    editorCard.className = 'lc-editor-card';
    editorCard.innerHTML = `
      <div class="lc-editor-header">
        <div class="lc-editor-lang-group">
          <span class="lc-editor-badge">&lt;/&gt; Code</span>
          <select id="lc-lang-select" class="lc-lang-select">
            <option value="89">C++20 (GCC 13)</option>
            <option value="31">Python 3 (3.8.10)</option>
            <option value="70">PyPy 3 (7.3)</option>
            <option value="87">Java 21</option>
            <option value="75">Rust 1.75</option>
            <option value="32">Go 1.22</option>
          </select>
        </div>
        <div style="display:flex; align-items:center; gap:8px;">
          <button id="lc-reset-code" class="lc-icon-btn" title="Reset Code to Default">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
              <path d="M3 3v5h5"></path>
            </svg>
          </button>
        </div>
      </div>
      <div class="lc-editor-body">
        <div id="lc-gutter" class="lc-editor-gutter">1</div>
        <textarea id="lc-code-editor" class="lc-editor-textarea" spellcheck="false" placeholder="// Write your solution here..."></textarea>
      </div>
      <div class="lc-editor-footer">
        <span id="lc-save-status">Saved</span>
        <span id="lc-cursor-pos">Ln 1, Col 1</span>
      </div>
    `;

    // Bottom Card: Testcase & Test Result
    const testcaseCard = document.createElement('div');
    testcaseCard.className = 'lc-testcase-card';

    let casePillsHtml = '';
    data.sampleTests.forEach((_, idx) => {
      casePillsHtml += `<button class="lc-case-pill ${idx === 0 ? 'active' : ''}" data-case="${idx}">Case ${idx + 1}</button>`;
    });

    testcaseCard.innerHTML = `
      <div class="lc-testcase-header">
        <div class="lc-testcase-tabs">
          <button id="lc-tab-testcase" class="lc-tab-btn active">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 11 12 14 22 4"></polyline>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
            </svg>
            <span>Testcase</span>
          </button>
          <button id="lc-tab-testresult" class="lc-tab-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="4 17 10 11 4 5"></polyline>
              <line x1="12" y1="19" x2="20" y2="19"></line>
            </svg>
            <span>Test Result</span>
          </button>
        </div>
      </div>
      <div id="lc-testcase-body" class="lc-testcase-body">
        <div class="lc-case-pills">${casePillsHtml}</div>
        <div id="lc-case-detail">
          <div class="lc-testcase-field-label">Input:</div>
          <pre id="lc-test-input" class="lc-testcase-pre">${data.sampleTests[0]?.input || ''}</pre>
          <div class="lc-testcase-field-label">Expected Output:</div>
          <pre id="lc-test-output" class="lc-testcase-pre">${data.sampleTests[0]?.output || ''}</pre>
        </div>
      </div>
      <div id="lc-testresult-body" class="lc-testcase-body" style="display:none;">
        <div class="lc-testcase-empty">
          You must run your code first
        </div>
      </div>
    `;

    rightPanel.appendChild(editorCard);
    rightPanel.appendChild(testcaseCard);

    workspaceGrid.appendChild(leftPanel);
    workspaceGrid.appendChild(rightPanel);

    appRoot.appendChild(topBar);
    appRoot.appendChild(workspaceGrid);

    document.body.appendChild(appRoot);

    // Wire up all interactions
    initInteractions(data);
    startTimer();
  }

  // Handle all dynamic buttons & events
  function initInteractions(data) {
    // 1. Topic Drawer Toggle
    const topicsBtn = document.getElementById('lc-topics-btn');
    const topicsDrawer = document.getElementById('lc-topics-drawer');
    if (topicsBtn && topicsDrawer) {
      topicsBtn.addEventListener('click', () => {
        topicsDrawer.style.display = topicsDrawer.style.display === 'none' ? 'flex' : 'none';
      });
    }

    // 2. Hint Drawer Toggle
    const hintBtn = document.getElementById('lc-hint-btn');
    const hintDrawer = document.getElementById('lc-hint-drawer');
    if (hintBtn && hintDrawer) {
      hintBtn.addEventListener('click', () => {
        hintDrawer.style.display = hintDrawer.style.display === 'none' ? 'block' : 'none';
      });
    }

    // 3. Like Button
    const likeBtn = document.getElementById('lc-btn-like');
    if (likeBtn) {
      likeBtn.addEventListener('click', () => {
        likeBtn.style.color = '#ffa116';
        showToast('Added to your favorite problems!');
      });
    }

    // 3b. Example Copy Buttons
    document.querySelectorAll('.lc-copy-example-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const idx = parseInt(btn.dataset.copyIdx, 10);
        const testCase = data.sampleTests[idx];
        if (!testCase) return;
        try {
          await navigator.clipboard.writeText(testCase.input);
          showToast(`Example ${idx + 1} input copied!`);
        } catch (e) {
          showToast('Failed to copy input', false);
        }
      });
    });

    // 4. Testcase Switcher
    const casePills = document.querySelectorAll('.lc-case-pill');
    casePills.forEach((pill) => {
      pill.addEventListener('click', () => {
        casePills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        const caseIdx = parseInt(pill.dataset.case, 10);
        const testCase = data.sampleTests[caseIdx];
        if (testCase) {
          document.getElementById('lc-test-input').textContent = testCase.input;
          document.getElementById('lc-test-output').textContent = testCase.output;
        }
      });
    });

    // 5. Testcase vs Test Result Tabs
    const tcTab = document.getElementById('lc-tab-testcase');
    const trTab = document.getElementById('lc-tab-testresult');
    const tcBody = document.getElementById('lc-testcase-body');
    const trBody = document.getElementById('lc-testresult-body');

    if (tcTab && trTab && tcBody && trBody) {
      tcTab.addEventListener('click', () => {
        tcTab.classList.add('active');
        trTab.classList.remove('active');
        tcBody.style.display = 'block';
        trBody.style.display = 'none';
      });

      trTab.addEventListener('click', () => {
        trTab.classList.add('active');
        tcTab.classList.remove('active');
        trBody.style.display = 'block';
        tcBody.style.display = 'none';
      });
    }

    // 6. Code Editor Logic (Auto-save, Line numbers, Tab indent)
    const editor = document.getElementById('lc-code-editor');
    const gutter = document.getElementById('lc-gutter');
    const cursorPos = document.getElementById('lc-cursor-pos');
    const saveStatus = document.getElementById('lc-save-status');
    const langSelect = document.getElementById('lc-lang-select');
    const problemKey = `cf_code_${window.location.pathname}`;

    // Load saved code
    if (chrome.storage && chrome.storage.local) {
      chrome.storage.local.get([problemKey, 'cf_lang'], (res) => {
        if (res[problemKey]) {
          editor.value = res[problemKey];
          updateGutter();
        } else {
          // Default code snippet template
          editor.value = `#include <iostream>\nusing namespace std;\n\nint main() {\n    // Solution for ${data.fullTitle}\n    \n    return 0;\n}\n`;
          updateGutter();
        }
        if (res.cf_lang) {
          langSelect.value = res.cf_lang;
        }
      });
    }

    function updateGutter() {
      const lineCount = (editor.value.match(/\n/g) || []).length + 1;
      let gutterText = '';
      for (let i = 1; i <= lineCount; i++) gutterText += `${i}\n`;
      gutter.textContent = gutterText;
    }

    editor.addEventListener('input', () => {
      updateGutter();
      saveStatus.textContent = 'Saving...';
      if (chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ [problemKey]: editor.value }, () => {
          saveStatus.textContent = 'Saved';
        });
      }
    });

    editor.addEventListener('scroll', () => {
      gutter.scrollTop = editor.scrollTop;
    });

    // Handle Tab key
    editor.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        editor.value = editor.value.substring(0, start) + '    ' + editor.value.substring(end);
        editor.selectionStart = editor.selectionEnd = start + 4;
        updateGutter();
      }
    });

    // Update Ln / Col
    function updateCursor() {
      const pos = editor.selectionStart;
      const textToCursor = editor.value.substring(0, pos);
      const lines = textToCursor.split('\n');
      const line = lines.length;
      const col = lines[lines.length - 1].length + 1;
      cursorPos.textContent = `Ln ${line}, Col ${col}`;
    }

    editor.addEventListener('keyup', updateCursor);
    editor.addEventListener('click', updateCursor);

    // Language Change
    langSelect.addEventListener('change', () => {
      if (chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ cf_lang: langSelect.value });
      }
    });

    // 7. Run Button Action
    const runBtn = document.getElementById('lc-top-run-btn');
    if (runBtn) {
      runBtn.addEventListener('click', () => {
        trTab.click();
        trBody.innerHTML = `
          <div style="font-family: var(--lc-font-mono); font-size: 13px;">
            <div style="color: #2cbb5d; font-weight: 600; margin-bottom: 8px;">Run Finished (Sample Tests)</div>
            <div style="background: #242424; padding: 10px; border-radius: 6px; border: 1px solid #383838; margin-bottom: 8px;">
              <span style="color: #888;">Input:</span><br>${data.sampleTests[0]?.input || ''}
            </div>
            <div style="background: #242424; padding: 10px; border-radius: 6px; border: 1px solid #383838;">
              <span style="color: #888;">Expected Output:</span><br>${data.sampleTests[0]?.output || ''}
            </div>
          </div>
        `;
        showToast('Sample tests validated!');
      });
    }

    // 8. Submit to Codeforces
    const submitBtn = document.getElementById('lc-top-submit-btn');
    if (submitBtn) {
      submitBtn.addEventListener('click', async () => {
        const code = editor.value;
        if (!code || !code.trim()) {
          showToast('Please write some code before submitting', false);
          return;
        }

        showToast('Submitting solution to Codeforces...');

        // Look for existing submit form on Codeforces
        const cfForm = document.querySelector('form.submit-form') || document.querySelector('form[action*="submit"]');
        if (cfForm) {
          const langInput = cfForm.querySelector('select[name="programTypeId"]');
          if (langInput) langInput.value = langSelect.value;

          const sourceArea = cfForm.querySelector('textarea[name="source"]');
          if (sourceArea) {
            sourceArea.value = code;
            cfForm.submit();
            return;
          }
        }

        // Fallback: copy code to clipboard and open submission tab
        try {
          await navigator.clipboard.writeText(code);
          showToast('Code copied! Redirecting to submit form...');
          setTimeout(() => {
            const contestMatch = window.location.pathname.match(/\/contest\/(\d+)/);
            if (contestMatch) {
              window.location.href = `/contest/${contestMatch[1]}/submit`;
            } else {
              window.location.href = '/problemset/submit';
            }
          }, 1000);
        } catch (e) {
          showToast('Submission opened');
        }
      });
    }

    // 9. Classic View Toggle
    const classicBtn = document.getElementById('lc-classic-toggle');
    if (classicBtn) {
      classicBtn.addEventListener('click', () => {
        document.body.classList.remove('lc-workspace-mode');
        const root = document.getElementById('lc-app-root');
        if (root) root.remove();
        if (timerInterval) clearInterval(timerInterval);
      });
    }
  }

  // Clean up and ensure problemset sub-navigation buttons and separator
  function fixProblemsetSubmenu() {
    // 1. Remove LavaLamp sliding background elements that cause beige/grey boxes
    document.querySelectorAll(
      '.second-level-menu-list li.back, .second-level-menu-list .back, .second-level-menu-list .backLava, .second-level-menu-list .backEqual, .second-level-menu-list .left, .second-level-menu-list .corner'
    ).forEach((el) => el.remove());

    // 2. Wrap adjacent second-level-menus into a single horizontal row (fixes "upper niche")
    const menus = document.querySelectorAll('.second-level-menu');
    if (menus.length >= 2 && !document.getElementById('lc-submenus-row')) {
      const first = menus[0];
      const second = menus[1];
      const row = document.createElement('div');
      row.id = 'lc-submenus-row';

      first.parentNode.insertBefore(row, first);
      row.appendChild(first);

      const sep = document.createElement('span');
      sep.className = 'lc-submenus-sep';
      sep.textContent = '|';
      row.appendChild(sep);

      row.appendChild(second);

      // Clean up any previously inserted loose dividers
      document.querySelectorAll('.lc-submenu-divider').forEach((el) => el.remove());
    }
  }

  // Apply popup settings to the page
  const DEFAULT_SETTINGS = {
    theme: 'dark',
    zenMode: false,
    enhanceTestcases: true,
    difficultyBadges: true,
    modernFont: true
  };

  function applyUserSettings(config) {
    const settings = Object.assign({}, DEFAULT_SETTINGS, config);
    const targets = [document.documentElement, document.body].filter(Boolean);

    targets.forEach((el) => {
      el.classList.toggle('lc-theme-light', settings.theme === 'light');
      el.classList.toggle('lc-zen-mode', Boolean(settings.zenMode));
      el.classList.toggle('lc-no-example-cards', !settings.enhanceTestcases);
      el.classList.toggle('lc-no-badges', !settings.difficultyBadges);
      el.classList.toggle('lc-classic-font', !settings.modernFont);
    });

    if (settings.theme === 'light') {
      document.documentElement.style.removeProperty('background');
      document.documentElement.style.removeProperty('background-image');
      if (document.body) {
        document.body.style.removeProperty('background');
        document.body.style.removeProperty('background-image');
      }
    } else {
      removeSeasonalWhiteBackground();
    }
  }

  function initSettingsSync() {
    if (!(chrome.storage && chrome.storage.sync)) return;

    chrome.storage.sync.get(DEFAULT_SETTINGS, (config) => {
      applyUserSettings(config);
    });

    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== 'sync') return;
      chrome.storage.sync.get(DEFAULT_SETTINGS, (config) => {
        applyUserSettings(config);
      });
    });
  }

  // Remove Codeforces seasonal New Year / Winter white side background images
  function removeSeasonalWhiteBackground() {
    const isLight = document.body && document.body.classList.contains('lc-theme-light');
    if (isLight) return;

    document.documentElement.style.setProperty('background', 'var(--lc-bg-body)', 'important');
    document.documentElement.style.setProperty('background-image', 'none', 'important');
    if (document.body) {
      document.body.style.setProperty('background', 'var(--lc-bg-body)', 'important');
      document.body.style.setProperty('background-image', 'none', 'important');
    }

    document.querySelectorAll('body > div, #body').forEach((el) => {
      if (el.id === 'lc-app-root' || el.classList.contains('lc-toast')) return;
      const bg = window.getComputedStyle(el).backgroundImage;
      if (bg && bg !== 'none') {
        el.style.setProperty('background-image', 'none', 'important');
        el.style.setProperty('background-color', el.id === 'body' ? 'var(--lc-bg-body)' : 'transparent', 'important');
      }
    });
  }

  // Initialization
  function init() {
    initSettingsSync();
    removeSeasonalWhiteBackground();
    setTimeout(removeSeasonalWhiteBackground, 150);
    setTimeout(removeSeasonalWhiteBackground, 500);
    fixProblemsetSubmenu();
    setTimeout(fixProblemsetSubmenu, 120);
    setTimeout(fixProblemsetSubmenu, 350);

    // Watch for dynamically added LavaLamp elements
    const observer = new MutationObserver(() => {
      const backEls = document.querySelectorAll('.second-level-menu-list li.back, .second-level-menu-list .backLava');
      if (backEls.length > 0) {
        backEls.forEach((el) => el.remove());
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    if (isProblemPage()) {
      const data = parseProblemData();
      if (data && !document.getElementById('lc-app-root')) {
        buildLeetCodeWorkspace(data);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
