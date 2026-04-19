/* ============================================================
GATE CSE + DA TRACKER — script.js
No frameworks. No backend. Pure vanilla JS.
============================================================ */

‘use strict’;

/* ── ROADMAP DATA ─────────────────────────────────────────── */
const ROADMAP = [
{
phase: ‘Phase 1’,
title: ‘FOUNDATIONS (CORE MATH + PROGRAMMING)’,
subtitle: ‘Goal: build the base that unlocks everything else’,
topics: [
{
num: 1,
name: ‘Programming & Problem Solving’,
classification: ‘Common’,
importance: ‘High’,
toughness: ‘Easy–Medium’,
weightage: ‘Indirect (affects all)’,
subtopics: [
{
name: ‘Basics of Programming’,
chapters: [‘Variables, Data Types’, ‘Control Flow (if, loops)’, ‘Functions & Recursion’]
},
{
name: ‘Complexity’,
chapters: [‘Basic Complexity Thinking’, ‘Time Complexity’, ‘Space Complexity’]
}
]
},
{
num: 2,
name: ‘Discrete Mathematics’,
classification: ‘Common’,
importance: ‘Very High’,
toughness: ‘Medium’,
weightage: ‘~10–15%’,
subtopics: [
{
name: ‘Logic’,
chapters: [‘Propositional Logic’, ‘Predicate Logic’]
},
{
name: ‘Core Topics’,
chapters: [‘Set Theory & Relations’, ‘Functions’, ‘Combinatorics’]
},
{
name: ‘Advanced’,
chapters: [‘Graph Theory (BASICS)’, ‘Recurrence Relations’]
}
]
},
{
num: 3,
name: ‘Core Probability’,
classification: ‘Common’,
importance: ‘High’,
toughness: ‘Medium’,
weightage: ‘~5–8%’,
subtopics: [
{
name: ‘Probability’,
chapters: [‘Probability Basics’, ‘Conditional Probability’, ‘Random Variables’, ‘Distributions (Basic)’]
}
]
}
]
},
{
phase: ‘Phase 2’,
title: ‘CORE CSE (SYSTEM + LOGIC BUILDING)’,
subtitle: ‘’,
topics: [
{
num: 4,
name: ‘Data Structures’,
classification: ‘Common’,
importance: ‘Very High’,
toughness: ‘Medium’,
weightage: ‘~10–12%’,
subtopics: [
{
name: ‘Linear Structures’,
chapters: [‘Arrays’, ‘Linked Lists’, ‘Stacks & Queues’]
},
{
name: ‘Tree Structures’,
chapters: [‘Trees’, ‘Binary Trees’, ‘BST’, ‘Heaps’]
},
{
name: ‘Others’,
chapters: [‘Hashing’, ‘Graphs (Implementation)’]
}
]
},
{
num: 5,
name: ‘Algorithms’,
classification: ‘Common’,
importance: ‘Very High’,
toughness: ‘Hard’,
weightage: ‘~10–15%’,
subtopics: [
{
name: ‘Fundamentals’,
chapters: [‘Complexity Analysis’, ‘Divide & Conquer’, ‘Greedy Algorithms’, ‘Dynamic Programming’]
},
{
name: ‘Graph Algorithms’,
chapters: [‘BFS, DFS’, ‘Shortest Paths’, ‘Backtracking’]
}
]
},
{
num: 6,
name: ‘Computer Organization & Architecture (COA)’,
classification: ‘CSE Only’,
importance: ‘High’,
toughness: ‘Medium’,
weightage: ‘~8–10%’,
subtopics: [
{
name: ‘COA’,
chapters: [‘Number Systems’, ‘Boolean Algebra’, ‘Machine Instructions’, ‘CPU Organization’, ‘Memory Hierarchy’]
}
]
},
{
num: 7,
name: ‘Operating Systems’,
classification: ‘CSE Only’,
importance: ‘Very High’,
toughness: ‘Medium’,
weightage: ‘~10–12%’,
subtopics: [
{
name: ‘Core OS’,
chapters: [‘Processes & Threads’, ‘Scheduling’, ‘Deadlocks’]
},
{
name: ‘Memory & Files’,
chapters: [‘Memory Management’, ‘Virtual Memory’, ‘File Systems’]
}
]
},
{
num: 8,
name: ‘Database Management Systems (DBMS)’,
classification: ‘Common’,
importance: ‘High’,
toughness: ‘Easy–Medium’,
weightage: ‘~8–10%’,
subtopics: [
{
name: ‘Modeling & Query’,
chapters: [‘ER Model’, ‘Relational Model’, ‘SQL’]
},
{
name: ‘Transactions & Design’,
chapters: [‘Normalization’, ‘Transactions’, ‘Concurrency Control’]
}
]
},
{
num: 9,
name: ‘Computer Networks (CN)’,
classification: ‘CSE Only’,
importance: ‘Medium’,
toughness: ‘Medium’,
weightage: ‘~6–8%’,
subtopics: [
{
name: ‘Networks’,
chapters: [‘OSI Model’, ‘TCP/IP’, ‘Routing’, ‘Congestion Control’, ‘Application Layer’]
}
]
},
{
num: 10,
name: ‘Theory of Computation (TOC)’,
classification: ‘CSE Only’,
importance: ‘Medium–High’,
toughness: ‘Hard’,
weightage: ‘~6–8%’,
subtopics: [
{
name: ‘Automata & Languages’,
chapters: [‘Regular Languages’, ‘Finite Automata’, ‘Context-Free Grammars’, ‘Pushdown Automata’, ‘Turing Machines’]
}
]
}
]
},
{
phase: ‘Phase 3’,
title: ‘DA / AI CORE (DEPENDENCY MATH + APPLICATION)’,
subtitle: ‘’,
topics: [
{
num: 11,
name: ‘Linear Algebra’,
classification: ‘DA Only’,
importance: ‘Very High’,
toughness: ‘Medium–Hard’,
weightage: ‘~10–12%’,
subtopics: [
{
name: ‘Linear Algebra’,
chapters: [‘Vectors’, ‘Matrices’, ‘Eigenvalues & Eigenvectors’, ‘Linear Transformations’]
}
]
},
{
num: 12,
name: ‘Statistics’,
classification: ‘DA Only’,
importance: ‘High’,
toughness: ‘Medium’,
weightage: ‘~8–10%’,
subtopics: [
{
name: ‘Statistics’,
chapters: [‘Descriptive Statistics’, ‘Mean, Variance’, ‘Sampling’, ‘Estimation’, ‘Hypothesis Testing’]
}
]
},
{
num: 13,
name: ‘Machine Learning’,
classification: ‘DA Only’,
importance: ‘Very High’,
toughness: ‘Medium–Hard’,
weightage: ‘~15–20%’,
subtopics: [
{
name: ‘Supervised’,
chapters: [‘Regression’, ‘Classification’]
},
{
name: ‘Unsupervised’,
chapters: [‘Clustering’]
},
{
name: ‘Model Quality’,
chapters: [‘Model Evaluation’, ‘Overfitting & Regularization’]
}
]
},
{
num: 14,
name: ‘Artificial Intelligence’,
classification: ‘DA Only’,
importance: ‘Medium’,
toughness: ‘Medium’,
weightage: ‘~5–8%’,
subtopics: [
{
name: ‘AI’,
chapters: [‘Search Algorithms’, ‘Knowledge Representation’, ‘Reasoning’, ‘Basics of NLP’]
}
]
}
]
},
{
phase: ‘Phase 4’,
title: ‘ADVANCED + REMAINING MATH’,
subtitle: ‘’,
topics: [
{
num: 15,
name: ‘Advanced Probability & Statistics’,
classification: ‘DA Only’,
importance: ‘Medium’,
toughness: ‘Hard’,
weightage: ‘Low–Medium’,
subtopics: [
{
name: ‘Advanced Stats’,
chapters: [‘Advanced Distributions’, ‘Bayesian Methods’, ‘Advanced Inference’]
}
]
},
{
num: 16,
name: ‘Optimization Techniques’,
classification: ‘DA Only’,
importance: ‘Medium’,
toughness: ‘Hard’,
weightage: ‘~5–8%’,
subtopics: [
{
name: ‘Optimization’,
chapters: [‘Gradient Descent’, ‘Convex Optimization’, ‘Lagrange Multipliers’]
}
]
},
{
num: 17,
name: ‘Full Revision + Weak Areas’,
classification: ‘Common’,
importance: ‘Critical’,
toughness: ‘High’,
weightage: ‘Entire exam’,
subtopics: [
{
name: ‘Revision’,
chapters: [‘Full Syllabus Revision’, ‘Weak Area Consolidation’, ‘Previous Year Papers’, ‘Mock Tests’]
}
]
}
]
},
{
phase: ‘Phase 0’,
title: ‘General Aptitude (PARALLEL — START DAY 1)’,
subtitle: ‘15 marks FIXED ~15% | Run parallel from Day 1’,
topics: [
{
num: 0,
name: ‘General Aptitude’,
classification: ‘Common’,
importance: ‘Very High’,
toughness: ‘Easy–Medium’,
weightage: ‘15 marks (Fixed ~15%)’,
subtopics: [
{
name: ‘Verbal Ability’,
chapters: [‘Reading Comprehension’, ‘Sentence Completion’, ‘Vocabulary’, ‘Grammar’]
},
{
name: ‘Quantitative Aptitude’,
chapters: [‘Percentages’, ‘Ratios’, ‘Averages’, ‘Time & Work’, ‘Profit & Loss’, ‘Speed, Time & Distance’]
},
{
name: ‘Analytical Ability’,
chapters: [‘Logical Reasoning’, ‘Series’, ‘Puzzles’]
}
]
}
]
}
];

const COLS = [‘Video’, ‘Notes’, ‘Problems’, ‘PYQs’, ‘Rev 1’, ‘Rev 2’];

/* ── STATE ────────────────────────────────────────────────── */
let state = {
checks: {},         // { checkboxId: boolean }
checkTimes: {},     // { checkboxId: timestamp }
streak: {
lastActiveDate: null,
currentStreak: 0,
longestStreak: 0
},
timelines: {},      // { phaseKey: dateString }
recentActions: []   // timestamps of recent check actions (for anti-cheat)
};

/* ── HELPERS ──────────────────────────────────────────────── */
function safeId(str) {
return str.replace(/[^a-zA-Z0-9]/g, ‘_’);
}

function makeCheckId(phaseIdx, topicIdx, subtopicIdx, chapterIdx, col) {
return `ck_p${phaseIdx}_t${topicIdx}_s${subtopicIdx}_c${chapterIdx}_${safeId(col)}`;
}

function todayStr() {
return new Date().toISOString().slice(0, 10);
}

function loadState() {
try {
const raw = localStorage.getItem(‘gate_tracker_v2’);
if (raw) {
const parsed = JSON.parse(raw);
state = Object.assign(state, parsed);
}
} catch(e) {}
}

function saveState() {
try {
localStorage.setItem(‘gate_tracker_v2’, JSON.stringify(state));
} catch(e) {}
}

/* ── ANTI-CHEAT ───────────────────────────────────────────── */
const ANTICHEAT_WINDOW_MS = 5000;
const ANTICHEAT_MAX_CHECKS = 5;
const MIN_HOLD_MS = 5000;
let anticheatTimer = null;

function showAntiCheatWarning() {
const el = document.getElementById(‘anticheat-msg’);
el.classList.remove(‘hidden’);
clearTimeout(anticheatTimer);
anticheatTimer = setTimeout(() => el.classList.add(‘hidden’), 4000);
}

function isAntiCheatTriggered(id) {
const now = Date.now();
// Purge old actions outside the window
state.recentActions = state.recentActions.filter(t => now - t < ANTICHEAT_WINDOW_MS);
state.recentActions.push(now);
if (state.recentActions.length > ANTICHEAT_MAX_CHECKS) {
return true;
}
// Check hold time: if this box was previously unchecked and is now being checked,
// ensure it wasn’t toggled too fast (< MIN_HOLD_MS since unchecked)
const lastToggle = state.checkTimes[id];
if (lastToggle && (now - lastToggle) < MIN_HOLD_MS) {
return true;
}
return false;
}

/* ── STREAK ───────────────────────────────────────────────── */
function recordStudyDay() {
const today = todayStr();
const s = state.streak;
if (s.lastActiveDate === today) return; // already counted today

const yesterday = new Date();
yesterday.setDate(yesterday.getDate() - 1);
const yStr = yesterday.toISOString().slice(0, 10);

if (s.lastActiveDate === yStr) {
s.currentStreak += 1;
} else {
s.currentStreak = 1;
}
s.longestStreak = Math.max(s.longestStreak, s.currentStreak);
s.lastActiveDate = today;
saveState();
renderStreaks();
}

function checkStreakWarning() {
const s = state.streak;
if (!s.lastActiveDate || s.currentStreak === 0) return;
const today = todayStr();
const yesterday = new Date();
yesterday.setDate(yesterday.getDate() - 1);
const yStr = yesterday.toISOString().slice(0, 10);
// Show warning if last activity was yesterday (streak intact but day not started)
if (s.lastActiveDate === yStr) {
document.getElementById(‘streak-warn’).classList.remove(‘hidden’);
} else {
document.getElementById(‘streak-warn’).classList.add(‘hidden’);
}
}

/* ── PROGRESS CALCULATION ─────────────────────────────────── */
function getAllChapterIds(phaseIdx, topicIdx, subtopicIdx, chapterIdx) {
return COLS.map(col => makeCheckId(phaseIdx, topicIdx, subtopicIdx, chapterIdx, col));
}

function chapterProgress(phaseIdx, topicIdx, subtopicIdx, chapterIdx) {
const ids = getAllChapterIds(phaseIdx, topicIdx, subtopicIdx, chapterIdx);
const checked = ids.filter(id => state.checks[id]).length;
return { checked, total: ids.length };
}

function subtopicProgress(phaseIdx, topicIdx, subtopicIdx) {
const subtopic = ROADMAP[phaseIdx].topics[topicIdx].subtopics[subtopicIdx];
let checked = 0, total = 0;
subtopic.chapters.forEach((_, ci) => {
const p = chapterProgress(phaseIdx, topicIdx, subtopicIdx, ci);
checked += p.checked; total += p.total;
});
return { checked, total };
}

function topicProgress(phaseIdx, topicIdx) {
const topic = ROADMAP[phaseIdx].topics[topicIdx];
let checked = 0, total = 0;
topic.subtopics.forEach((_, si) => {
const p = subtopicProgress(phaseIdx, topicIdx, si);
checked += p.checked; total += p.total;
});
return { checked, total };
}

function phaseProgress(phaseIdx) {
const phase = ROADMAP[phaseIdx];
let checked = 0, total = 0;
phase.topics.forEach((_, ti) => {
const p = topicProgress(phaseIdx, ti);
checked += p.checked; total += p.total;
});
return { checked, total };
}

function overallProgress() {
let checked = 0, total = 0;
ROADMAP.forEach((_, pi) => {
const p = phaseProgress(pi);
checked += p.checked; total += p.total;
});
return { checked, total };
}

function pct(checked, total) {
if (total === 0) return 0;
return Math.round((checked / total) * 100);
}

/* ── RENDER SIDEBAR PROGRESS ──────────────────────────────── */
function renderStreaks() {
document.getElementById(‘cur-streak’).textContent = state.streak.currentStreak;
document.getElementById(‘lng-streak’).textContent = state.streak.longestStreak;
}

function renderSidebar() {
// Overall
const ov = overallProgress();
const ovPct = pct(ov.checked, ov.total);
document.getElementById(‘overall-pct’).textContent = ovPct + ‘%’;
document.getElementById(‘overall-bar’).style.width = ovPct + ‘%’;

// Phase progress
const ppl = document.getElementById(‘phase-progress-list’);
ppl.innerHTML = ‘’;
ROADMAP.forEach((phase, pi) => {
const pp = phaseProgress(pi);
const ppct = pct(pp.checked, pp.total);
const div = document.createElement(‘div’);
div.className = ‘phase-prog-item’;
div.innerHTML = `<div class="phase-prog-label"> <span style="font-size:12px">${phase.phase}: ${phase.title.substring(0,28)}…</span> <span>${ppct}%</span> </div> <div class="phase-mini-bar"><div class="phase-mini-fill" style="width:${ppct}%"></div></div>`;
ppl.appendChild(div);
});

// Topic progress
const tpl = document.getElementById(‘topic-progress-list’);
tpl.innerHTML = ‘’;
ROADMAP.forEach((phase, pi) => {
phase.topics.forEach((topic, ti) => {
const tp = topicProgress(pi, ti);
const tpct = pct(tp.checked, tp.total);
const div = document.createElement(‘div’);
div.className = ‘topic-prog-item’;
div.innerHTML = `<div class="topic-prog-label"> <span>${topic.num > 0 ? topic.num + '. ' : ''}${topic.name.substring(0,26)}…</span> <span>${tpct}%</span> </div> <div class="topic-mini-bar"><div class="topic-mini-fill" style="width:${tpct}%"></div></div>`;
tpl.appendChild(div);
});
});

// Analytics: Revision coverage
let revChecked = 0, revTotal = 0;
ROADMAP.forEach((phase, pi) => {
phase.topics.forEach((topic, ti) => {
topic.subtopics.forEach((sub, si) => {
sub.chapters.forEach((_, ci) => {
[‘Rev 1’, ‘Rev 2’].forEach(col => {
const id = makeCheckId(pi, ti, si, ci, col);
revTotal++;
if (state.checks[id]) revChecked++;
});
});
});
});
});
document.getElementById(‘rev-coverage’).textContent = pct(revChecked, revTotal) + ‘%’;

// Weak areas: topics < 30%
const waEl = document.getElementById(‘weak-areas’);
waEl.innerHTML = ‘’;
ROADMAP.forEach((phase, pi) => {
phase.topics.forEach((topic, ti) => {
const tp = topicProgress(pi, ti);
if (tp.total > 0 && pct(tp.checked, tp.total) < 30) {
const tag = document.createElement(‘div’);
tag.className = ‘weak-tag’;
tag.textContent = topic.name.substring(0, 22);
waEl.appendChild(tag);
}
});
});
if (waEl.children.length === 0) {
waEl.innerHTML = ‘<span style="color:var(--accent2);font-size:11px;">None — great work! 🎉</span>’;
}

renderStreaks();
checkStreakWarning();
}

/* ── UPDATE A ROW (highlight + status) ───────────────────── */
function updateRowStyle(row, phaseIdx, topicIdx, subtopicIdx, chapterIdx) {
const { checked, total } = chapterProgress(phaseIdx, topicIdx, subtopicIdx, chapterIdx);
const statusDot = row.querySelector(’.status-dot’);
row.classList.remove(‘row-complete’, ‘row-inprogress’);
if (checked === 0) {
if (statusDot) statusDot.textContent = ‘🔴’;
} else if (checked === total) {
row.classList.add(‘row-complete’);
if (statusDot) statusDot.textContent = ‘🟢’;
} else {
row.classList.add(‘row-inprogress’);
if (statusDot) statusDot.textContent = ‘🟡’;
}
}

/* ── UPDATE PHASE HEADER ──────────────────────────────────── */
function updatePhaseHeader(phaseIdx) {
const pp = phaseProgress(phaseIdx);
const ppct = pct(pp.checked, pp.total);

const pctEl = document.getElementById(`phase-pct-${phaseIdx}`);
if (pctEl) pctEl.textContent = ppct + ‘%’;

const doneEl = document.getElementById(`phase-done-${phaseIdx}`);
if (doneEl) doneEl.textContent = (ppct === 100) ? ‘✅’ : ‘’;

// Timeline tracking
updatePhaseTracking(phaseIdx);
}

function updateTopicPct(phaseIdx, topicIdx) {
const tp = topicProgress(phaseIdx, topicIdx);
const el = document.getElementById(`topic-pct-${phaseIdx}-${topicIdx}`);
if (el) el.textContent = pct(tp.checked, tp.total) + ‘%’;
}

/* ── TIMELINE ─────────────────────────────────────────────── */
function updatePhaseTracking(phaseIdx) {
const key = `phase_${phaseIdx}`;
const dateStr = state.timelines[key];
const badgeEl = document.getElementById(`track-badge-${phaseIdx}`);
if (!badgeEl) return;
if (!dateStr) { badgeEl.textContent = ‘’; return; }

const pp = phaseProgress(phaseIdx);
const ppct = pct(pp.checked, pp.total);
const target = new Date(dateStr);
const now = new Date();
const daysLeft = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
const remaining = 100 - ppct;

if (ppct >= 100) {
badgeEl.className = ‘phase-track-badge on-track’;
badgeEl.textContent = ‘✅ Done’;
} else if (daysLeft <= 0) {
badgeEl.className = ‘phase-track-badge behind’;
badgeEl.textContent = ‘⚠️ Overdue’;
} else {
// Rough heuristic: if progress/day needed is feasible
const needed = remaining / daysLeft;
if (needed > 5) {
badgeEl.className = ‘phase-track-badge behind’;
badgeEl.textContent = ‘📉 Behind schedule’;
} else {
badgeEl.className = ‘phase-track-badge on-track’;
badgeEl.textContent = ‘✅ On track’;
}
}
}

/* ── CHECKBOX HANDLER ─────────────────────────────────────── */
function handleCheckbox(e, phaseIdx, topicIdx, subtopicIdx, chapterIdx) {
const cb = e.target;
const id = cb.id;
const isChecking = cb.checked;

if (isChecking && isAntiCheatTriggered(id)) {
cb.checked = false;
showAntiCheatWarning();
return;
}

state.checks[id] = isChecking;
state.checkTimes[id] = Date.now();
saveState();

// Update UI
const row = cb.closest(‘tr’);
updateRowStyle(row, phaseIdx, topicIdx, subtopicIdx, chapterIdx);
updateTopicPct(phaseIdx, topicIdx);
updatePhaseHeader(phaseIdx);
renderSidebar();

if (isChecking) recordStudyDay();
}

/* ── RENDER TABLE ─────────────────────────────────────────── */
function renderChapterTable(container, phaseIdx, topicIdx, subtopicIdx, chapters) {
const wrap = document.createElement(‘div’);
wrap.className = ‘chapter-table-wrap’;

const table = document.createElement(‘table’);
table.className = ‘chapter-table’;

// Head
const thead = document.createElement(‘thead’);
const headRow = document.createElement(‘tr’);
[‘Chapter’, ‘Status’, …COLS].forEach(col => {
const th = document.createElement(‘th’);
th.textContent = col;
headRow.appendChild(th);
});
thead.appendChild(headRow);
table.appendChild(thead);

// Body
const tbody = document.createElement(‘tbody’);
chapters.forEach((chapter, ci) => {
const tr = document.createElement(‘tr’);
tr.dataset.chapter = chapter.toLowerCase();


// Chapter name
const tdName = document.createElement('td');
tdName.innerHTML = `<span class="chapter-text">${chapter}</span>`;
tr.appendChild(tdName);

// Status
const tdStatus = document.createElement('td');
tdStatus.innerHTML = '<span class="status-dot">🔴</span>';
tr.appendChild(tdStatus);

// Checkboxes
COLS.forEach(col => {
  const td = document.createElement('td');
  const id = makeCheckId(phaseIdx, topicIdx, subtopicIdx, ci, col);
  const cb = document.createElement('input');
  cb.type = 'checkbox';
  cb.className = 'ch-check';
  cb.id = id;
  cb.checked = !!state.checks[id];
  cb.addEventListener('change', e => handleCheckbox(e, phaseIdx, topicIdx, subtopicIdx, ci));
  td.appendChild(cb);
  tr.appendChild(td);
});

tbody.appendChild(tr);
// Initial style
updateRowStyle(tr, phaseIdx, topicIdx, subtopicIdx, ci);


});

table.appendChild(tbody);
wrap.appendChild(table);
container.appendChild(wrap);
}

/* ── RENDER FULL CONTENT ──────────────────────────────────── */
function renderContent() {
const content = document.getElementById(‘content’);
content.innerHTML = ‘’;

ROADMAP.forEach((phase, pi) => {
const phaseBlock = document.createElement(‘div’);
phaseBlock.className = ‘phase-block’;
phaseBlock.id = `phase-block-${pi}`;

// Phase header
const pp = phaseProgress(pi);
const ppct = pct(pp.checked, pp.total);
const phaseKey = `phase_${pi}`;

const header = document.createElement('div');
header.className = 'phase-header';
header.innerHTML = `
  <div class="phase-badge">${phase.phase}</div>
  <div class="phase-title">${phase.title}</div>
  <span class="phase-done-icon" id="phase-done-${pi}">${ppct === 100 ? '✅' : ''}</span>
  <div class="phase-pct" id="phase-pct-${pi}">${ppct}%</div>
  <div class="phase-timeline">
    <label>Target:</label>
    <input type="date" id="timeline-${pi}" value="${state.timelines[phaseKey] || ''}" title="Set target date for this phase"/>
    <span class="phase-track-badge" id="track-badge-${pi}"></span>
  </div>
`;
phaseBlock.appendChild(header);

// Timeline listener
setTimeout(() => {
  const dateInput = document.getElementById(`timeline-${pi}`);
  if (dateInput) {
    dateInput.addEventListener('change', e => {
      state.timelines[phaseKey] = e.target.value;
      saveState();
      updatePhaseTracking(pi);
    });
    updatePhaseTracking(pi);
  }
}, 0);

if (phase.subtitle) {
  const sub = document.createElement('div');
  sub.style.cssText = 'font-size:12px;color:var(--text-muted);margin-bottom:14px;margin-top:-10px;';
  sub.textContent = phase.subtitle;
  phaseBlock.appendChild(sub);
}

// Topics
phase.topics.forEach((topic, ti) => {
  const topicBlock = document.createElement('div');
  topicBlock.className = 'topic-block';
  topicBlock.id = `topic-block-${pi}-${ti}`;

  const tp = topicProgress(pi, ti);
  const tpct = pct(tp.checked, tp.total);

  // Classify tag
  let tagClass = 'tag-common';
  if (topic.classification === 'CSE Only') tagClass = 'tag-cse';
  if (topic.classification === 'DA Only') tagClass = 'tag-da';

  const topicHeader = document.createElement('div');
  topicHeader.className = 'topic-header';
  topicHeader.innerHTML = `
    <div class="topic-num">#${topic.num}</div>
    <div class="topic-name">${topic.name}</div>
    <span class="classify-tag ${tagClass}">${topic.classification}</span>
    <div class="topic-meta">${topic.importance} | ${topic.weightage}</div>
    <div class="topic-pct" id="topic-pct-${pi}-${ti}">${tpct}%</div>
  `;
  topicBlock.appendChild(topicHeader);

  // Subtopics
  topic.subtopics.forEach((sub, si) => {
    const subBlock = document.createElement('div');
    subBlock.className = 'subtopic-block';

    const subLabel = document.createElement('div');
    subLabel.className = 'subtopic-label';
    subLabel.textContent = sub.name;
    subBlock.appendChild(subLabel);

    renderChapterTable(subBlock, pi, ti, si, sub.chapters);
    topicBlock.appendChild(subBlock);
  });

  phaseBlock.appendChild(topicBlock);
});

content.appendChild(phaseBlock);


});
}

/* ── SEARCH ───────────────────────────────────────────────── */
let searchTimeout = null;
function applySearch(query) {
const q = query.trim().toLowerCase();
const rows = document.querySelectorAll(’.chapter-table tbody tr’);
rows.forEach(row => {
const chName = row.dataset.chapter || ‘’;
const textEl = row.querySelector(’.chapter-text’);
if (!textEl) return;

```
const original = textEl.textContent;
row.dataset.searchHidden = '0';

if (q) {
  if (chName.includes(q)) {
    // Highlight match
    const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    textEl.innerHTML = original.replace(re, '<span class="hl">$1</span>');
    row.dataset.searchHidden = '0';
  } else {
    textEl.textContent = original;
    row.dataset.searchHidden = '1';
  }
} else {
  textEl.textContent = original;
}
applyRowVisibility(row);


});
}

/* ── FILTERS ──────────────────────────────────────────────── */
let filterIncomplete = false;
let filterRevision = false;

function applyRowVisibility(row) {
const searchHidden = row.dataset.searchHidden === ‘1’;
let filterHidden = false;

if (filterIncomplete) {
filterHidden = row.classList.contains(‘row-complete’);
}
if (filterRevision && !filterHidden) {
// “revision pending” = rev1 or rev2 not checked
// We identify rev checkboxes by id suffix
const revIds = Array.from(row.querySelectorAll(’.ch-check’)).filter(cb =>
cb.id.includes(’_Rev_1’) || cb.id.includes(’_Rev_2’)
);
const allRevDone = revIds.length > 0 && revIds.every(cb => cb.checked);
filterHidden = allRevDone;
}

row.classList.toggle(‘row-hidden’, searchHidden || filterHidden);
}

function applyFilters() {
const rows = document.querySelectorAll(’.chapter-table tbody tr’);
rows.forEach(row => applyRowVisibility(row));
}

/* ── INIT ─────────────────────────────────────────────────── */
function init() {
loadState();
renderContent();
renderSidebar();

// Search
const searchInput = document.getElementById(‘search-input’);
const searchClear = document.getElementById(‘search-clear’);
searchInput.addEventListener(‘input’, () => {
clearTimeout(searchTimeout);
searchTimeout = setTimeout(() => {
applySearch(searchInput.value);
}, 200);
});
searchClear.addEventListener(‘click’, () => {
searchInput.value = ‘’;
applySearch(’’);
});

// Filters
const btnIncomplete = document.getElementById(‘filter-incomplete’);
const btnRevision = document.getElementById(‘filter-revision’);

btnIncomplete.addEventListener(‘click’, () => {
filterIncomplete = !filterIncomplete;
btnIncomplete.dataset.active = filterIncomplete;
applyFilters();
});
btnRevision.addEventListener(‘click’, () => {
filterRevision = !filterRevision;
btnRevision.dataset.active = filterRevision;
applyFilters();
});

// Sidebar toggle
const sidebar = document.getElementById(‘sidebar’);
const toggleBtn = document.getElementById(‘sidebar-toggle’);
toggleBtn.addEventListener(‘click’, () => {
sidebar.classList.toggle(‘hidden-sidebar’);
sidebar.classList.toggle(‘mobile-open’);
});

checkStreakWarning();
}

document.addEventListener(‘DOMContentLoaded’, init);