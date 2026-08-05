/* ==========================================================================
   Physio Motion — Clinical Simulation Platform
   Design tokens derived from the uploaded palette
   ========================================================================== */

@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');

:root {
  --maroon: #524646;
  --maroon-700: #443a3a;
  --maroon-900: #2e2626;
  --sage: #A8A492;
  --sage-200: #dad7cb;
  --sage-100: #ece9e0;
  --cream: #FCF2E5;
  --cream-soft: #f7ead9;
  --orange: #EC5B38;
  --orange-700: #d1492b;
  --success: #5a7a5e;
  --danger: #b23f3f;

  --font-ar: 'Cairo', sans-serif;
  --font-en: 'IBM Plex Sans', sans-serif;
  --font-mono: 'IBM Plex Mono', monospace;

  --radius: 14px;
  --radius-sm: 8px;
  --shadow-soft: 0 8px 24px rgba(46, 38, 38, 0.08);
  --shadow-card: 0 2px 10px rgba(46, 38, 38, 0.06);
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  margin: 0;
  font-family: var(--font-ar);
  background: var(--cream);
  color: var(--maroon-900);
  line-height: 1.6;
  min-height: 100vh;
}

h1, h2, h3, h4 { font-family: var(--font-ar); font-weight: 700; margin: 0; }

p { margin: 0; }

a { color: inherit; text-decoration: none; }

button, .btn {
  font-family: var(--font-ar);
  font-weight: 600;
  font-size: 15px;
  border: none;
  border-radius: var(--radius-sm);
  padding: 12px 22px;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease, background 0.15s ease;
}
button:disabled { opacity: 0.45; cursor: not-allowed; }

.btn-primary {
  background: var(--orange);
  color: var(--cream);
}
.btn-primary:hover:not(:disabled) { background: var(--orange-700); transform: translateY(-1px); }

.btn-secondary {
  background: transparent;
  color: var(--maroon);
  border: 1.5px solid var(--sage-200);
}
.btn-secondary:hover:not(:disabled) { border-color: var(--maroon); }

.btn-block { width: 100%; display: block; }

input, select {
  font-family: var(--font-ar);
  width: 100%;
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  border: 1.5px solid var(--sage-200);
  background: #fff;
  font-size: 15px;
  color: var(--maroon-900);
}
input:focus, select:focus {
  outline: none;
  border-color: var(--orange);
  box-shadow: 0 0 0 3px rgba(236, 91, 56, 0.15);
}
input::placeholder { color: var(--sage); }

label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: var(--maroon-700);
  margin-bottom: 6px;
}

/* Focus visibility for keyboard nav */
a:focus-visible, button:focus-visible, input:focus-visible {
  outline: 2px solid var(--orange);
  outline-offset: 2px;
}

/* ==========================================================================
   Layout shell used across app pages (not the login page)
   ========================================================================== */

.app-shell { min-height: 100vh; display: flex; flex-direction: column; }

.topbar {
  background: var(--maroon);
  color: var(--cream);
  padding: 16px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.topbar .brand { display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 18px; }
.topbar .brand .pulse-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--orange); box-shadow: 0 0 0 4px rgba(236,91,56,0.25); }
.topbar .user-chip {
  display: flex; align-items: center; gap: 10px;
  background: rgba(252,242,229,0.08);
  padding: 6px 14px 6px 6px;
  border-radius: 999px;
  font-size: 13px;
}
.topbar .user-chip .avatar {
  width: 30px; height: 30px; border-radius: 50%;
  background: var(--orange); color: var(--cream);
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 13px;
}

main.container {
  max-width: 1080px;
  margin: 0 auto;
  padding: 36px 24px 80px;
  width: 100%;
}

.page-header { margin-bottom: 28px; }
.page-header h1 { font-size: 26px; margin-bottom: 6px; }
.page-header p { color: var(--maroon-700); font-size: 14.5px; }

.breadcrumb {
  font-size: 13px; color: var(--sage);
  margin-bottom: 14px;
  display: flex; gap: 6px; align-items: center;
}
.breadcrumb a { color: var(--maroon-700); font-weight: 600; }

/* ==========================================================================
   Login page
   ========================================================================== */

.login-shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1.05fr 1fr;
}
@media (max-width: 860px) {
  .login-shell { grid-template-columns: 1fr; }
  .login-visual { display: none; }
}

.login-visual {
  background: var(--maroon);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 48px;
  color: var(--cream);
}
.login-visual .brand-mark { font-size: 20px; font-weight: 800; display: flex; align-items: center; gap: 10px; }
.login-visual .brand-mark .pulse-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--orange); box-shadow: 0 0 0 5px rgba(236,91,56,0.25); }

.login-visual .tagline {
  font-size: 30px;
  font-weight: 800;
  line-height: 1.4;
  max-width: 460px;
}
.login-visual .tagline span { color: var(--orange); }

.ecg-wrap { position: absolute; inset-inline: 0; bottom: 90px; opacity: 0.9; }
.ecg-wrap svg { width: 100%; height: 140px; display: block; }
.ecg-line {
  fill: none;
  stroke: var(--orange);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1400;
  stroke-dashoffset: 1400;
  animation: draw-ecg 3.2s ease-in-out infinite;
}
@media (prefers-reduced-motion: reduce) {
  .ecg-line { animation: none; stroke-dashoffset: 0; }
}
@keyframes draw-ecg {
  0% { stroke-dashoffset: 1400; }
  60% { stroke-dashoffset: 0; }
  100% { stroke-dashoffset: -1400; }
}

.login-visual .footnote { font-size: 12.5px; color: var(--sage-200); }

.login-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 28px;
}
.login-card { width: 100%; max-width: 380px; }
.login-card .card-head { margin-bottom: 30px; }
.login-card .card-head h1 { font-size: 24px; margin-bottom: 8px; }
.login-card .card-head p { color: var(--maroon-700); font-size: 14px; }

.field { margin-bottom: 18px; }

.form-footer-row {
  display: flex; justify-content: space-between; align-items: center;
  margin-top: 6px; margin-bottom: 22px; font-size: 13px;
}
.form-footer-row a { color: var(--orange); font-weight: 600; }

.divider {
  display: flex; align-items: center; gap: 12px;
  color: var(--sage); font-size: 12.5px;
  margin: 22px 0;
}
.divider::before, .divider::after { content: ""; flex: 1; height: 1px; background: var(--sage-200); }

.switch-mode { text-align: center; margin-top: 20px; font-size: 13.5px; color: var(--maroon-700); }
.switch-mode a { color: var(--orange); font-weight: 700; }

.form-error {
  background: rgba(178,63,63,0.08);
  color: var(--danger);
  border: 1px solid rgba(178,63,63,0.25);
  border-radius: var(--radius-sm);
  padding: 10px 14px;
  font-size: 13px;
  margin-bottom: 16px;
  display: none;
}
.form-error.show { display: block; }

/* ==========================================================================
   Dashboard
   ========================================================================== */

.stats-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0,1fr));
  gap: 14px;
  margin-bottom: 32px;
}
@media (max-width: 720px) { .stats-row { grid-template-columns: repeat(2, 1fr); } }

.stat-card {
  background: #fff;
  border: 1px solid var(--sage-100);
  border-radius: var(--radius);
  padding: 18px;
  box-shadow: var(--shadow-card);
}
.stat-card .label { font-size: 12.5px; color: var(--maroon-700); font-weight: 600; margin-bottom: 8px; }
.stat-card .value { font-family: var(--font-mono); font-size: 26px; font-weight: 600; color: var(--maroon-900); }
.stat-card .value .unit { font-size: 13px; color: var(--sage); margin-right: 4px; }

.grid-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0,1fr));
  gap: 16px;
}
@media (max-width: 860px) { .grid-cards { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 560px) { .grid-cards { grid-template-columns: 1fr; } }

.action-card {
  background: #fff;
  border: 1px solid var(--sage-100);
  border-radius: var(--radius);
  padding: 22px;
  box-shadow: var(--shadow-card);
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
  cursor: pointer;
}
.action-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-soft); border-color: var(--sage-200); }
.action-card .icon-badge {
  width: 42px; height: 42px; border-radius: 12px;
  background: var(--cream-soft);
  display: flex; align-items: center; justify-content: center;
  font-size: 20px;
}
.action-card.featured { background: var(--maroon); color: var(--cream); border-color: var(--maroon); }
.action-card.featured .icon-badge { background: rgba(252,242,229,0.12); }
.action-card.featured p.desc { color: var(--sage-200); }
.action-card h3 { font-size: 16.5px; }
.action-card p.desc { font-size: 13px; color: var(--maroon-700); }
.action-card .tag {
  align-self: flex-start;
  font-size: 11px; font-weight: 700;
  background: var(--orange); color: #fff;
  padding: 3px 10px; border-radius: 999px;
  font-family: var(--font-en);
  letter-spacing: 0.3px;
}

.section-title { font-size: 17px; font-weight: 700; margin: 36px 0 16px; }

/* ==========================================================================
   Region / case select
   ========================================================================== */

.region-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0,1fr));
  gap: 14px;
}
@media (max-width: 860px) { .region-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 480px) { .region-grid { grid-template-columns: 1fr; } }

.region-card {
  background: #fff;
  border: 1.5px solid var(--sage-100);
  border-radius: var(--radius);
  padding: 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.15s ease;
}
.region-card:hover:not(.disabled) { border-color: var(--orange); transform: translateY(-2px); }
.region-card .name-ar { font-weight: 700; font-size: 15.5px; margin-bottom: 3px; }
.region-card .name-en { font-family: var(--font-en); font-size: 12px; color: var(--sage); text-transform: uppercase; letter-spacing: 0.5px; }
.region-card .count { font-family: var(--font-mono); font-size: 12.5px; color: var(--maroon-700); margin-top: 10px; }
.region-card.disabled { opacity: 0.5; cursor: not-allowed; }
.region-card.disabled .count { color: var(--sage); }

/* ==========================================================================
   Case player
   ========================================================================== */

.case-shell { max-width: 720px; margin: 0 auto; padding: 32px 20px 90px; }

.progress-track {
  display: flex; gap: 6px; margin-bottom: 26px;
}
.progress-track .seg {
  height: 5px; flex: 1; border-radius: 999px;
  background: var(--sage-100);
}
.progress-track .seg.done { background: var(--orange); }
.progress-track .seg.current { background: var(--sage-200); }

.patient-card {
  background: var(--maroon);
  color: var(--cream);
  border-radius: var(--radius);
  padding: 22px;
  margin-bottom: 20px;
}
.patient-card .row { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
.patient-card .avatar {
  width: 46px; height: 46px; border-radius: 50%;
  background: var(--orange); display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-family: var(--font-mono); font-size: 15px;
}
.patient-card .meta-line { font-size: 13px; color: var(--sage-200); }
.patient-card .quote {
  font-family: var(--font-en);
  font-size: 17px;
  font-style: italic;
  line-height: 1.5;
  border-right: 3px solid var(--orange);
  padding-right: 14px;
}

.history-box {
  background: #fff;
  border: 1px solid var(--sage-100);
  border-radius: var(--radius);
  padding: 18px;
  margin-bottom: 22px;
  font-size: 14px;
  color: var(--maroon-700);
}
.history-box .k { font-family: var(--font-en); font-weight: 600; color: var(--maroon-900); }

.step-title { font-size: 15px; font-weight: 700; margin-bottom: 14px; }
.step-hint { font-size: 13px; color: var(--maroon-700); margin-bottom: 14px; }

.option-row {
  background: #fff;
  border: 1.5px solid var(--sage-100);
  border-radius: var(--radius-sm);
  padding: 13px 16px;
  margin-bottom: 10px;
}
.option-row .top { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
.option-row .opt-text { font-family: var(--font-en); font-size: 14.5px; }
.option-row .feedback { font-size: 13px; margin-top: 8px; line-height: 1.5; }
.option-row .feedback.correct { color: var(--success); }
.option-row .feedback.wrong { color: var(--danger); }
.option-row .mini-btn {
  font-size: 12.5px; padding: 7px 14px; min-width: 78px;
  background: var(--cream-soft); color: var(--maroon-900);
}
.option-row .mini-btn:hover:not(:disabled) { background: var(--orange); color: #fff; }
.option-row .order-badge {
  font-family: var(--font-mono); font-weight: 600; font-size: 13px;
  color: var(--orange); margin-left: 6px;
}

.step-footer { margin-top: 20px; }

.score-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;
  margin: 22px 0;
}
.score-tile {
  background: #fff; border: 1px solid var(--sage-100); border-radius: var(--radius);
  padding: 16px; text-align: center;
}
.score-tile .n { font-family: var(--font-mono); font-size: 24px; font-weight: 600; }
.score-tile .l { font-size: 12px; color: var(--maroon-700); margin-top: 4px; }

.overall-score {
  background: var(--maroon); color: var(--cream);
  border-radius: var(--radius); padding: 26px; text-align: center; margin-bottom: 6px;
}
.overall-score .n { font-family: var(--font-mono); font-size: 44px; font-weight: 600; color: var(--orange); }
.overall-score .l { font-size: 13px; color: var(--sage-200); margin-top: 4px; }

.learning-box {
  background: var(--cream-soft);
  border-right: 3px solid var(--orange);
  border-radius: var(--radius-sm);
  padding: 18px;
  margin: 22px 0;
}
.learning-box h4 { font-size: 14.5px; margin-bottom: 10px; }
.learning-box ul { margin: 0; padding-inline-start: 18px; font-size: 13.5px; color: var(--maroon-700); line-height: 1.8; }

.footer-note {
  text-align: center; font-size: 12px; color: var(--sage); margin-top: 40px;
}
