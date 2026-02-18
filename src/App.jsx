import { useState, useEffect, useRef } from "react";

// ============================================================
// DESIGN: Dark editorial / creative agency aesthetic
// Deep charcoal base, electric amber accent, mono typography
// ============================================================

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0d0d0f;
    --bg2: #141417;
    --bg3: #1c1c21;
    --border: #2a2a32;
    --amber: #f5a623;
    --amber2: #ffcc5f;
    --green: #39d98a;
    --red: #ff5f5f;
    --blue: #5b8def;
    --purple: #a78bfa;
    --text: #e8e8ec;
    --muted: #6b6b7e;
    --card: #16161b;
    --radius: 12px;
    --font: 'Syne', sans-serif;
    --mono: 'JetBrains Mono', monospace;
  }

  body { background: var(--bg); color: var(--text); font-family: var(--font); min-height: 100vh; overflow-x: hidden; }

  ::-webkit-scrollbar { width: 4px; } 
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }

  /* ---- LAYOUT ---- */
  .app { display: flex; min-height: 100vh; }
  .sidebar {
    width: 240px; min-height: 100vh; background: var(--bg2);
    border-right: 1px solid var(--border); display: flex; flex-direction: column;
    position: fixed; top: 0; left: 0; z-index: 100;
  }
  .main { margin-left: 240px; flex: 1; min-height: 100vh; }

  /* ---- SIDEBAR ---- */
  .sidebar-logo {
    padding: 24px 20px 16px;
    border-bottom: 1px solid var(--border);
  }
  .logo-text {
    font-size: 15px; font-weight: 800; letter-spacing: -0.5px;
    background: linear-gradient(135deg, var(--amber), var(--amber2));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    line-height: 1.2;
  }
  .logo-sub { font-family: var(--mono); font-size: 10px; color: var(--muted); margin-top: 2px; letter-spacing: 1px; }

  .sidebar-nav { padding: 16px 12px; flex: 1; }
  .nav-section-label {
    font-family: var(--mono); font-size: 9px; letter-spacing: 2px;
    color: var(--muted); padding: 8px 8px 4px; text-transform: uppercase;
  }
  .nav-item {
    display: flex; align-items: center; gap: 10px; padding: 9px 12px;
    border-radius: 8px; cursor: pointer; font-size: 13px; font-weight: 600;
    color: var(--muted); transition: all 0.15s; margin-bottom: 2px;
    border: 1px solid transparent;
  }
  .nav-item:hover { background: var(--bg3); color: var(--text); }
  .nav-item.active { background: rgba(245,166,35,0.1); color: var(--amber); border-color: rgba(245,166,35,0.2); }
  .nav-icon { font-size: 16px; width: 20px; text-align: center; }

  .sidebar-footer { padding: 16px 12px; border-top: 1px solid var(--border); }
  .user-card {
    display: flex; align-items: center; gap: 10px; padding: 10px 12px;
    background: var(--bg3); border-radius: 10px; cursor: pointer;
  }
  .user-avatar {
    width: 32px; height: 32px; background: linear-gradient(135deg,var(--amber),#ff6b35);
    border-radius: 8px; display: flex; align-items: center; justify-content: center;
    font-size: 13px; font-weight: 800; color: #000;
  }
  .user-info { flex: 1; min-width: 0; }
  .user-name { font-size: 12px; font-weight: 700; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .user-plan { font-family: var(--mono); font-size: 9px; color: var(--amber); letter-spacing: 1px; }

  .credits-bar { padding: 12px; }
  .credits-label { display: flex; justify-content: space-between; font-family: var(--mono); font-size: 10px; color: var(--muted); margin-bottom: 6px; }
  .credits-track { height: 4px; background: var(--bg3); border-radius: 4px; overflow: hidden; }
  .credits-fill { height: 100%; border-radius: 4px; background: linear-gradient(90deg, var(--amber), var(--amber2)); transition: width 0.5s; }

  /* ---- TOP BAR ---- */
  .topbar {
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 32px; height: 60px; border-bottom: 1px solid var(--border);
    background: rgba(13,13,15,0.8); backdrop-filter: blur(12px);
    position: sticky; top: 0; z-index: 50;
  }
  .topbar-title { font-size: 20px; font-weight: 800; letter-spacing: -0.5px; }
  .topbar-actions { display: flex; gap: 10px; align-items: center; }

  /* ---- BUTTONS ---- */
  .btn {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 8px 16px; border-radius: 8px; font-family: var(--font);
    font-size: 13px; font-weight: 700; cursor: pointer; border: none;
    transition: all 0.15s; text-decoration: none;
  }
  .btn-primary { background: var(--amber); color: #000; }
  .btn-primary:hover { background: var(--amber2); transform: translateY(-1px); box-shadow: 0 4px 20px rgba(245,166,35,0.3); }
  .btn-ghost { background: transparent; color: var(--muted); border: 1px solid var(--border); }
  .btn-ghost:hover { background: var(--bg3); color: var(--text); }
  .btn-danger { background: rgba(255,95,95,0.1); color: var(--red); border: 1px solid rgba(255,95,95,0.2); }
  .btn-sm { padding: 5px 10px; font-size: 11px; }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none !important; }

  /* ---- CONTENT ---- */
  .page { padding: 32px; }
  .page-header { margin-bottom: 32px; }
  .page-header h1 { font-size: 28px; font-weight: 800; letter-spacing: -1px; margin-bottom: 6px; }
  .page-header p { color: var(--muted); font-size: 14px; }

  /* ---- CARDS ---- */
  .card {
    background: var(--card); border: 1px solid var(--border);
    border-radius: var(--radius); padding: 24px;
  }
  .card-sm { padding: 16px; }

  /* ---- GRID ---- */
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }
  .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }

  /* ---- UPLOAD ZONE ---- */
  .upload-zone {
    border: 2px dashed var(--border); border-radius: var(--radius);
    padding: 48px; text-align: center; cursor: pointer; transition: all 0.2s;
    position: relative; overflow: hidden;
  }
  .upload-zone:hover, .upload-zone.dragging {
    border-color: var(--amber); background: rgba(245,166,35,0.05);
  }
  .upload-icon { font-size: 48px; margin-bottom: 12px; }
  .upload-title { font-size: 18px; font-weight: 700; margin-bottom: 6px; }
  .upload-sub { color: var(--muted); font-size: 13px; }
  .upload-types { display: flex; gap: 8px; justify-content: center; margin-top: 16px; flex-wrap: wrap; }
  .type-badge {
    padding: 4px 10px; background: var(--bg3); border: 1px solid var(--border);
    border-radius: 20px; font-family: var(--mono); font-size: 10px; color: var(--muted);
  }

  /* ---- PLATFORM SELECTOR ---- */
  .platform-grid { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  .platform-btn {
    display: flex; align-items: center; gap: 8px; padding: 8px 14px;
    background: var(--bg3); border: 1px solid var(--border); border-radius: 8px;
    cursor: pointer; font-size: 12px; font-weight: 600; transition: all 0.15s;
    color: var(--muted);
  }
  .platform-btn.selected { border-color: var(--amber); color: var(--amber); background: rgba(245,166,35,0.08); }
  .platform-btn:hover { border-color: var(--border); color: var(--text); }
  .platform-emoji { font-size: 16px; }

  /* ---- AI PROVIDER ---- */
  .ai-selector { display: flex; gap: 8px; }
  .ai-option {
    flex: 1; padding: 12px; background: var(--bg3); border: 1px solid var(--border);
    border-radius: 8px; cursor: pointer; text-align: center; transition: all 0.15s;
  }
  .ai-option.active { border-color: var(--blue); background: rgba(91,141,239,0.08); }
  .ai-option-name { font-size: 12px; font-weight: 700; margin-bottom: 2px; }
  .ai-option-model { font-family: var(--mono); font-size: 9px; color: var(--muted); }

  /* ---- OUTPUT CARDS ---- */
  .output-section { margin-top: 32px; }
  .output-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
  .output-title { font-size: 16px; font-weight: 800; }
  .platform-outputs { display: flex; flex-direction: column; gap: 12px; }
  .output-card {
    background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius);
    overflow: hidden;
  }
  .output-card-header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 16px; border-bottom: 1px solid var(--border);
    background: var(--bg3);
  }
  .output-platform { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; }
  .output-body { padding: 16px; }
  .output-text {
    font-size: 14px; line-height: 1.6; color: var(--text); white-space: pre-wrap;
    font-family: inherit;
  }
  .output-actions { display: flex; gap: 6px; }
  .char-count { font-family: var(--mono); font-size: 10px; color: var(--muted); }

  /* ---- GENERATING ANIMATION ---- */
  .generating {
    display: flex; align-items: center; gap: 12px; padding: 20px;
    color: var(--amber); font-family: var(--mono); font-size: 13px;
  }
  .spinner {
    width: 20px; height: 20px; border: 2px solid rgba(245,166,35,0.2);
    border-top-color: var(--amber); border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  .progress-bar {
    height: 2px; background: var(--border); border-radius: 2px; overflow: hidden; margin: 8px 0;
  }
  .progress-fill {
    height: 100%; background: linear-gradient(90deg, var(--amber), var(--amber2));
    border-radius: 2px; transition: width 0.3s;
    box-shadow: 0 0 8px rgba(245,166,35,0.5);
  }

  /* ---- STATS CARDS ---- */
  .stat-card { position: relative; overflow: hidden; }
  .stat-value { font-size: 36px; font-weight: 800; letter-spacing: -2px; margin-bottom: 4px; }
  .stat-label { font-family: var(--mono); font-size: 10px; color: var(--muted); letter-spacing: 1px; text-transform: uppercase; }
  .stat-change { font-size: 12px; margin-top: 8px; }
  .stat-change.up { color: var(--green); }
  .stat-change.down { color: var(--red); }
  .stat-bg { position: absolute; top: -10px; right: -10px; font-size: 60px; opacity: 0.04; }

  /* ---- HISTORY TABLE ---- */
  .table { width: 100%; border-collapse: collapse; }
  .table th {
    text-align: left; padding: 10px 16px; font-family: var(--mono);
    font-size: 10px; color: var(--muted); letter-spacing: 1px; text-transform: uppercase;
    border-bottom: 1px solid var(--border);
  }
  .table td { padding: 12px 16px; border-bottom: 1px solid rgba(42,42,50,0.5); font-size: 13px; vertical-align: middle; }
  .table tr:last-child td { border-bottom: none; }
  .table tr:hover td { background: rgba(255,255,255,0.02); }

  /* ---- BADGES ---- */
  .badge {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 3px 8px; border-radius: 20px; font-family: var(--mono);
    font-size: 10px; font-weight: 500;
  }
  .badge-green { background: rgba(57,217,138,0.1); color: var(--green); border: 1px solid rgba(57,217,138,0.2); }
  .badge-amber { background: rgba(245,166,35,0.1); color: var(--amber); border: 1px solid rgba(245,166,35,0.2); }
  .badge-blue { background: rgba(91,141,239,0.1); color: var(--blue); border: 1px solid rgba(91,141,239,0.2); }
  .badge-purple { background: rgba(167,139,250,0.1); color: var(--purple); border: 1px solid rgba(167,139,250,0.2); }
  .badge-muted { background: var(--bg3); color: var(--muted); border: 1px solid var(--border); }

  /* ---- SCHEDULING ---- */
  .schedule-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; }
  .schedule-day { text-align: center; }
  .day-label { font-family: var(--mono); font-size: 9px; color: var(--muted); padding: 4px 0; letter-spacing: 1px; }
  .day-slots { display: flex; flex-direction: column; gap: 3px; min-height: 80px; padding: 4px; }
  .schedule-slot {
    padding: 4px 6px; border-radius: 4px; font-size: 10px; font-weight: 600;
    cursor: pointer; transition: opacity 0.15s;
  }
  .schedule-slot:hover { opacity: 0.8; }
  .slot-twitter { background: rgba(91,141,239,0.2); color: var(--blue); border-left: 2px solid var(--blue); }
  .slot-instagram { background: rgba(167,139,250,0.2); color: var(--purple); border-left: 2px solid var(--purple); }
  .slot-linkedin { background: rgba(57,217,138,0.2); color: var(--green); border-left: 2px solid var(--green); }
  .slot-email { background: rgba(245,166,35,0.2); color: var(--amber); border-left: 2px solid var(--amber); }

  /* ---- PRICING ---- */
  .pricing-card { border-radius: var(--radius); padding: 28px; position: relative; overflow: hidden; }
  .pricing-card.featured {
    border-color: var(--amber); background: linear-gradient(135deg, rgba(245,166,35,0.05), rgba(255,204,95,0.02));
  }
  .pricing-badge {
    position: absolute; top: 12px; right: 12px;
    background: var(--amber); color: #000; font-size: 10px; font-weight: 800;
    padding: 3px 8px; border-radius: 20px; letter-spacing: 1px;
  }
  .pricing-name { font-size: 14px; font-weight: 700; color: var(--muted); margin-bottom: 8px; }
  .pricing-price { font-size: 40px; font-weight: 800; letter-spacing: -2px; margin-bottom: 4px; }
  .pricing-period { font-family: var(--mono); font-size: 11px; color: var(--muted); }
  .pricing-features { margin: 20px 0; display: flex; flex-direction: column; gap: 8px; }
  .pricing-feature { display: flex; align-items: center; gap: 8px; font-size: 13px; }
  .feature-check { color: var(--green); font-size: 12px; }

  /* ---- SETTINGS ---- */
  .settings-section { margin-bottom: 32px; }
  .settings-title { font-size: 14px; font-weight: 800; margin-bottom: 4px; letter-spacing: -0.3px; }
  .settings-desc { font-size: 12px; color: var(--muted); margin-bottom: 16px; }

  .form-group { margin-bottom: 16px; }
  .form-label { display: block; font-family: var(--mono); font-size: 11px; color: var(--muted); margin-bottom: 6px; letter-spacing: 0.5px; }
  .form-input {
    width: 100%; padding: 10px 14px; background: var(--bg3); border: 1px solid var(--border);
    border-radius: 8px; color: var(--text); font-family: var(--font); font-size: 13px;
    transition: border-color 0.15s; outline: none;
  }
  .form-input:focus { border-color: var(--amber); }
  .form-input::placeholder { color: var(--muted); }
  .form-textarea { resize: vertical; min-height: 100px; }

  .toggle {
    width: 40px; height: 22px; background: var(--bg3); border-radius: 11px;
    border: 1px solid var(--border); cursor: pointer; transition: all 0.2s;
    position: relative; display: inline-block;
  }
  .toggle::after {
    content: ''; position: absolute; width: 16px; height: 16px;
    background: var(--muted); border-radius: 50%; top: 2px; left: 2px;
    transition: all 0.2s;
  }
  .toggle.on { background: rgba(245,166,35,0.2); border-color: var(--amber); }
  .toggle.on::after { background: var(--amber); transform: translateX(18px); }

  /* ---- AUTH ---- */
  .auth-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.9);
    display: flex; align-items: center; justify-content: center; z-index: 1000;
    backdrop-filter: blur(8px);
  }
  .auth-card {
    background: var(--bg2); border: 1px solid var(--border);
    border-radius: 16px; padding: 40px; width: 400px; max-width: 90vw;
  }
  .auth-logo { text-align: center; margin-bottom: 32px; }
  .auth-title { font-size: 24px; font-weight: 800; text-align: center; margin-bottom: 4px; }
  .auth-sub { color: var(--muted); font-size: 13px; text-align: center; margin-bottom: 28px; }
  .auth-tabs { display: flex; gap: 0; margin-bottom: 24px; border: 1px solid var(--border); border-radius: 8px; overflow: hidden; }
  .auth-tab {
    flex: 1; padding: 9px; text-align: center; font-size: 13px; font-weight: 700;
    cursor: pointer; transition: all 0.15s; color: var(--muted);
  }
  .auth-tab.active { background: var(--amber); color: #000; }
  .auth-divider { text-align: center; margin: 16px 0; font-family: var(--mono); font-size: 10px; color: var(--muted); }

  /* ---- TOAST ---- */
  .toast-container { position: fixed; top: 20px; right: 20px; z-index: 9999; display: flex; flex-direction: column; gap: 8px; }
  .toast {
    background: var(--bg2); border: 1px solid var(--border); border-radius: 8px;
    padding: 12px 16px; font-size: 13px; display: flex; align-items: center; gap: 10px;
    animation: slideIn 0.2s ease; max-width: 300px;
  }
  .toast.success { border-color: rgba(57,217,138,0.3); }
  .toast.error { border-color: rgba(255,95,95,0.3); }
  @keyframes slideIn { from { transform: translateX(20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

  /* ---- TABS ---- */
  .tabs { display: flex; gap: 0; border-bottom: 1px solid var(--border); margin-bottom: 24px; }
  .tab {
    padding: 10px 16px; font-size: 13px; font-weight: 700; cursor: pointer;
    color: var(--muted); border-bottom: 2px solid transparent; transition: all 0.15s; margin-bottom: -1px;
  }
  .tab.active { color: var(--amber); border-bottom-color: var(--amber); }
  .tab:hover { color: var(--text); }

  /* ---- EMPTY STATE ---- */
  .empty-state { text-align: center; padding: 60px 20px; color: var(--muted); }
  .empty-icon { font-size: 48px; margin-bottom: 12px; opacity: 0.5; }
  .empty-title { font-size: 16px; font-weight: 700; color: var(--text); margin-bottom: 6px; }
  .empty-desc { font-size: 13px; }

  /* ---- MISC ---- */
  .flex { display: flex; }
  .flex-col { display: flex; flex-direction: column; }
  .items-center { align-items: center; }
  .justify-between { justify-content: space-between; }
  .gap-8 { gap: 8px; }
  .gap-12 { gap: 12px; }
  .gap-16 { gap: 16px; }
  .mb-8 { margin-bottom: 8px; }
  .mb-16 { margin-bottom: 16px; }
  .mb-24 { margin-bottom: 24px; }
  .text-muted { color: var(--muted); }
  .text-amber { color: var(--amber); }
  .text-green { color: var(--green); }
  .text-sm { font-size: 12px; }
  .font-mono { font-family: var(--mono); }
  .w-full { width: 100%; }
  .mt-auto { margin-top: auto; }
  .divider { height: 1px; background: var(--border); margin: 24px 0; }
`;

// ============================================================
// DATA & HELPERS
// ============================================================

const PLATFORMS = [
  { id: "twitter", name: "X / Twitter", emoji: "𝕏", color: "#5b8def", limit: 280 },
  { id: "instagram", name: "Instagram", emoji: "📸", color: "#a78bfa", limit: 2200 },
  { id: "linkedin", name: "LinkedIn", emoji: "💼", color: "#39d98a", limit: 3000 },
  { id: "threads", name: "Threads", emoji: "🧵", color: "#e8e8ec", limit: 500 },
  { id: "email", name: "Email", emoji: "📧", color: "#f5a623", limit: 5000 },
  { id: "youtube", name: "YouTube Short", emoji: "▶️", color: "#ff5f5f", limit: 1000 },
];

const TONES = ["Professional", "Casual", "Humorous", "Authoritative", "Inspiring", "Conversational"];
const CONTENT_TYPES = ["Blog Post", "YouTube Video", "Podcast Transcript", "PDF/Document", "Raw Text"];

const HISTORY_DATA = [
  { id: 1, title: "10 React Hooks You Need to Know", date: "2025-01-14", platforms: ["twitter","linkedin","email"], status: "completed", credits: 4 },
  { id: 2, title: "Why AI Will Transform Marketing in 2025", date: "2025-01-12", platforms: ["instagram","threads","linkedin"], status: "completed", credits: 3 },
  { id: 3, title: "Building SaaS Products on a Budget", date: "2025-01-10", platforms: ["twitter","email"], status: "completed", credits: 2 },
  { id: 4, title: "The Future of Remote Work", date: "2025-01-08", platforms: ["twitter","linkedin","instagram","email"], status: "completed", credits: 5 },
];

const SCHEDULE_DATA = {
  Mon: [{ platform: "twitter", time: "9:00", text: "Hook post →" }, { platform: "linkedin", time: "12:00", text: "Article →" }],
  Tue: [{ platform: "instagram", time: "11:00", text: "Carousel →" }],
  Wed: [{ platform: "email", time: "10:00", text: "Newsletter" }, { platform: "twitter", time: "15:00", text: "Thread →" }],
  Thu: [{ platform: "threads", time: "9:00", text: "Story →" }],
  Fri: [{ platform: "linkedin", time: "8:00", text: "Post →" }, { platform: "instagram", time: "18:00", text: "Reel →" }],
  Sat: [],
  Sun: [{ platform: "twitter", time: "20:00", text: "Quote →" }],
};

// AI content generator (uses Claude API)
const generateWithClaude = async (content, platform, tone) => {
  const prompts = {
    twitter: `You are a viral Twitter/X copywriter. Take this content and create a punchy tweet thread (3-5 tweets) with strong hooks. Use line breaks, numbers, and emojis strategically. Tone: ${tone}.\n\nContent:\n${content}\n\nOutput the thread with each tweet separated by ---`,
    instagram: `You are an Instagram content strategist. Transform this content into an engaging Instagram caption with hook, value, CTA, and 20-30 relevant hashtags. Tone: ${tone}.\n\nContent:\n${content}`,
    linkedin: `You are a LinkedIn thought leader. Transform this into a professional LinkedIn post with a story-driven hook, key insights, actionable takeaways, and engagement question. Tone: ${tone}.\n\nContent:\n${content}`,
    threads: `You are a Threads content creator. Create an engaging Threads post (under 500 chars) that sparks conversation. Tone: ${tone}.\n\nContent:\n${content}`,
    email: `You are an email marketing expert. Transform this content into a compelling email with: Subject line, Preview text, engaging body with clear sections, and strong CTA. Tone: ${tone}.\n\nContent:\n${content}`,
    youtube: `You are a YouTube Shorts scriptwriter. Create a 60-second video script with: Hook (0-3s), Main content (3-50s), CTA (50-60s). Include [VISUAL] directions. Tone: ${tone}.\n\nContent:\n${content}`,
  };

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      messages: [{ role: "user", content: prompts[platform] || prompts.twitter }],
    }),
  });
  const data = await response.json();
  return data.content?.[0]?.text || "Unable to generate content. Please try again.";
};

// ============================================================
// TOAST
// ============================================================
function useToast() {
  const [toasts, setToasts] = useState([]);
  const add = (msg, type = "success") => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000);
  };
  return { toasts, add };
}

function ToastContainer({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          <span>{t.type === "success" ? "✓" : "✕"}</span>
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// AUTH MODAL
// ============================================================
function AuthModal({ onAuth }) {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ email: "", password: "", name: "" });

  const handle = (e) => {
    e.preventDefault();
    onAuth({ name: form.name || form.email.split("@")[0], email: form.email, plan: "Starter", credits: 50, usedCredits: 12 });
  };

  return (
    <div className="auth-overlay">
      <div className="auth-card">
        <div className="auth-logo">
          <div style={{ fontSize: 32, marginBottom: 8 }}>⚡</div>
          <div className="logo-text" style={{ fontSize: 20, textAlign: "center" }}>RepurposeAI</div>
        </div>
        <div className="auth-tabs">
          <div className={`auth-tab ${tab === "login" ? "active" : ""}`} onClick={() => setTab("login")}>Sign In</div>
          <div className={`auth-tab ${tab === "signup" ? "active" : ""}`} onClick={() => setTab("signup")}>Sign Up</div>
        </div>
        <form onSubmit={handle}>
          {tab === "signup" && (
            <div className="form-group">
              <label className="form-label">FULL NAME</label>
              <input className="form-input" placeholder="Your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            </div>
          )}
          <div className="form-group">
            <label className="form-label">EMAIL</label>
            <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          </div>
          <div className="form-group">
            <label className="form-label">PASSWORD</label>
            <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
          </div>
          <button type="submit" className="btn btn-primary w-full" style={{ justifyContent: "center", padding: "12px" }}>
            {tab === "login" ? "Sign In →" : "Create Account →"}
          </button>
        </form>
        <div className="auth-divider">— OR DEMO ACCESS —</div>
        <button className="btn btn-ghost w-full" style={{ justifyContent: "center" }} onClick={() => onAuth({ name: "Alex Creator", email: "alex@demo.com", plan: "Pro", credits: 200, usedCredits: 47 })}>
          Continue as Demo User
        </button>
        {tab === "signup" && (
          <p style={{ textAlign: "center", fontSize: 11, color: "var(--muted)", marginTop: 16 }}>
            Free plan includes 10 credits/month. No credit card required.
          </p>
        )}
      </div>
    </div>
  );
}

// ============================================================
// GENERATE PAGE
// ============================================================
function GeneratePage({ user, setUser, toast }) {
  const [content, setContent] = useState("");
  const [contentType, setContentType] = useState("Blog Post");
  const [selectedPlatforms, setSelectedPlatforms] = useState(["twitter", "linkedin"]);
  const [tone, setTone] = useState("Professional");
  const [aiProvider, setAiProvider] = useState("claude");
  const [apiKey, setApiKey] = useState("");
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [outputs, setOutputs] = useState({});
  const [progressLabel, setProgressLabel] = useState("");
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef();

  const togglePlatform = (id) => {
    setSelectedPlatforms(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  };

  const handleFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => setContent(e.target.result?.slice(0, 3000) || "");
    reader.readAsText(file);
  };

  const generate = async () => {
    if (!content.trim()) { toast.add("Please add some content first", "error"); return; }
    if (selectedPlatforms.length === 0) { toast.add("Select at least one platform", "error"); return; }
    if (user.credits - user.usedCredits < selectedPlatforms.length) { toast.add("Not enough credits! Upgrade your plan.", "error"); return; }

    setGenerating(true);
    setOutputs({});
    const newOutputs = {};
    const total = selectedPlatforms.length;

    for (let i = 0; i < total; i++) {
      const pid = selectedPlatforms[i];
      const pname = PLATFORMS.find(p => p.id === pid)?.name || pid;
      setProgressLabel(`Generating ${pname} content...`);
      setProgress(Math.round((i / total) * 100));

      try {
        const result = await generateWithClaude(content, pid, tone);
        newOutputs[pid] = result;
        setOutputs({ ...newOutputs });
      } catch (err) {
        newOutputs[pid] = `Error generating content: ${err.message}`;
        setOutputs({ ...newOutputs });
      }
    }

    setProgress(100);
    setProgressLabel("Complete!");
    setGenerating(false);
    setUser(u => ({ ...u, usedCredits: u.usedCredits + selectedPlatforms.length }));
    toast.add(`Generated content for ${total} platform${total > 1 ? "s" : ""}! Used ${total} credits.`);
  };

  const copyText = (text) => {
    navigator.clipboard.writeText(text).then(() => toast.add("Copied to clipboard!"));
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Generate Content</h1>
        <p>Upload or paste your content → AI repurposes it for every platform</p>
      </div>

      <div className="grid-2" style={{ gap: 24 }}>
        {/* LEFT: INPUT */}
        <div className="flex-col gap-16">
          {/* Upload Zone */}
          <div
            className={`upload-zone ${dragging ? "dragging" : ""}`}
            onClick={() => fileRef.current.click()}
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={e => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
          >
            <input ref={fileRef} type="file" style={{ display: "none" }} accept=".txt,.md,.pdf" onChange={e => handleFile(e.target.files[0])} />
            <div className="upload-icon">📄</div>
            <div className="upload-title">Drop or click to upload</div>
            <div className="upload-sub">Or paste content below</div>
            <div className="upload-types">
              {CONTENT_TYPES.map(t => <span key={t} className={`type-badge ${contentType === t ? "" : ""}`} style={{ cursor: "pointer", borderColor: contentType === t ? "var(--amber)" : "" }} onClick={e => { e.stopPropagation(); setContentType(t); }}>{t}</span>)}
            </div>
          </div>

          {/* Text Input */}
          <div className="card" style={{ padding: 0 }}>
            <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)" }}>CONTENT INPUT</span>
              <span className="badge badge-muted">{content.length} chars</span>
            </div>
            <textarea
              className="form-input form-textarea"
              style={{ border: "none", borderRadius: 0, minHeight: 200, background: "transparent" }}
              placeholder="Paste your blog post, video transcript, article, or any content here..."
              value={content}
              onChange={e => setContent(e.target.value)}
            />
          </div>

          {/* AI Provider */}
          <div className="card">
            <div className="mb-8" style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", marginBottom: 12 }}>AI PROVIDER</div>
            <div className="ai-selector">
              {[
                { id: "claude", name: "Claude", model: "claude-sonnet-4-20250514", color: "var(--amber)" },
                { id: "openai", name: "OpenAI", model: "gpt-4o (bring key)", color: "var(--green)" },
                { id: "grok", name: "Grok", model: "grok-2 (bring key)", color: "var(--purple)" },
              ].map(ai => (
                <div key={ai.id} className={`ai-option ${aiProvider === ai.id ? "active" : ""}`} onClick={() => setAiProvider(ai.id)} style={{ borderColor: aiProvider === ai.id ? ai.color : "" }}>
                  <div className="ai-option-name" style={{ color: aiProvider === ai.id ? ai.color : "" }}>{ai.name}</div>
                  <div className="ai-option-model">{ai.model}</div>
                </div>
              ))}
            </div>
            {aiProvider !== "claude" && (
              <div style={{ marginTop: 12 }}>
                <input className="form-input" placeholder={`Enter your ${aiProvider === "openai" ? "OpenAI" : "Grok"} API key...`} type="password" value={apiKey} onChange={e => setApiKey(e.target.value)} />
                <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>Key stored locally, never sent to our servers</div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: CONFIG */}
        <div className="flex-col gap-16">
          {/* Platform Selection */}
          <div className="card">
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", marginBottom: 12 }}>TARGET PLATFORMS ({selectedPlatforms.length} selected)</div>
            <div className="platform-grid">
              {PLATFORMS.map(p => (
                <div key={p.id} className={`platform-btn ${selectedPlatforms.includes(p.id) ? "selected" : ""}`} onClick={() => togglePlatform(p.id)}
                  style={{ borderColor: selectedPlatforms.includes(p.id) ? p.color : "" }}>
                  <span className="platform-emoji">{p.emoji}</span>
                  <span>{p.name}</span>
                  {selectedPlatforms.includes(p.id) && <span style={{ marginLeft: "auto", color: p.color }}>✓</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Tone */}
          <div className="card">
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", marginBottom: 12 }}>CONTENT TONE</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {TONES.map(t => (
                <div key={t} className={`platform-btn ${tone === t ? "selected" : ""}`} onClick={() => setTone(t)} style={{ borderColor: tone === t ? "var(--amber)" : "" }}>
                  {t}
                </div>
              ))}
            </div>
          </div>

          {/* Credits & Generate */}
          <div className="card">
            <div className="flex justify-between items-center mb-16">
              <div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>Credits Required</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>1 credit per platform</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: "var(--amber)" }}>{selectedPlatforms.length}</div>
                <div className="font-mono text-sm text-muted">{user.credits - user.usedCredits} available</div>
              </div>
            </div>

            {generating && (
              <div>
                <div className="generating">
                  <div className="spinner" />
                  <span>{progressLabel}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}

            <button className="btn btn-primary w-full" style={{ justifyContent: "center", padding: "14px", fontSize: 15 }} onClick={generate} disabled={generating || !content.trim() || selectedPlatforms.length === 0}>
              {generating ? "Generating..." : `✨ Generate Content (${selectedPlatforms.length} credit${selectedPlatforms.length !== 1 ? "s" : ""})`}
            </button>
          </div>
        </div>
      </div>

      {/* OUTPUTS */}
      {Object.keys(outputs).length > 0 && (
        <div className="output-section">
          <div className="output-header">
            <div className="output-title">🎉 Generated Content</div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-ghost btn-sm" onClick={() => { const all = Object.entries(outputs).map(([pid, text]) => `=== ${PLATFORMS.find(p=>p.id===pid)?.name} ===\n${text}`).join("\n\n"); navigator.clipboard.writeText(all).then(()=>toast.add("All content copied!")); }}>
                Copy All
              </button>
              <button className="btn btn-primary btn-sm">📅 Schedule All</button>
            </div>
          </div>
          <div className="platform-outputs">
            {Object.entries(outputs).map(([pid, text]) => {
              const platform = PLATFORMS.find(p => p.id === pid);
              return (
                <div key={pid} className="output-card">
                  <div className="output-card-header">
                    <div className="output-platform">
                      <span>{platform?.emoji}</span>
                      <span style={{ color: platform?.color }}>{platform?.name}</span>
                      {text.length > platform?.limit && <span className="badge badge-amber" style={{ marginLeft: 8 }}>Over limit</span>}
                    </div>
                    <div className="output-actions">
                      <span className="char-count">{text.length}/{platform?.limit} chars</span>
                      <button className="btn btn-ghost btn-sm" onClick={() => copyText(text)}>Copy</button>
                      <button className="btn btn-primary btn-sm">Schedule</button>
                    </div>
                  </div>
                  <div className="output-body">
                    <div className="output-text">{text}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// DASHBOARD PAGE
// ============================================================
function DashboardPage({ user }) {
  const stats = [
    { value: "47", label: "Posts Generated", change: "+12 this week", up: true, icon: "✨" },
    { value: "6", label: "Platforms Active", change: "All connected", up: true, icon: "🌐" },
    { value: `${user.credits - user.usedCredits}`, label: "Credits Left", change: `${user.usedCredits} used`, up: false, icon: "⚡" },
    { value: "89%", label: "Engagement Rate", change: "+4% vs last month", up: true, icon: "📈" },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1>Welcome back, {user.name.split(" ")[0]} 👋</h1>
        <p>Here's your content performance overview</p>
      </div>

      <div className="grid-4 mb-24">
        {stats.map((s, i) => (
          <div key={i} className="card stat-card">
            <div className="stat-bg">{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ color: i === 2 ? "var(--amber)" : "" }}>{s.value}</div>
            <div className={`stat-change ${s.up ? "up" : "down"}`}>{s.up ? "↑" : "↓"} {s.change}</div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ gap: 24, marginBottom: 24 }}>
        {/* Recent */}
        <div className="card">
          <div className="flex justify-between items-center mb-16">
            <div style={{ fontWeight: 800, fontSize: 15 }}>Recent Generations</div>
            <span className="badge badge-amber">Live</span>
          </div>
          {HISTORY_DATA.slice(0, 3).map(item => (
            <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
              <div style={{ width: 36, height: 36, background: "var(--bg3)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>✨</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.title}</div>
                <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{item.date} · {item.credits} credits</div>
              </div>
              <div style={{ display: "flex", gap: 4 }}>
                {item.platforms.slice(0, 3).map(pid => <span key={pid} style={{ fontSize: 14 }}>{PLATFORMS.find(p=>p.id===pid)?.emoji}</span>)}
              </div>
            </div>
          ))}
        </div>

        {/* Credits */}
        <div className="card">
          <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 16 }}>Credit Usage</div>
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <svg viewBox="0 0 120 120" width="120" height="120" style={{ display: "block", margin: "0 auto" }}>
              <circle cx="60" cy="60" r="50" fill="none" stroke="var(--bg3)" strokeWidth="12" />
              <circle cx="60" cy="60" r="50" fill="none" stroke="var(--amber)" strokeWidth="12"
                strokeDasharray={`${(user.usedCredits/user.credits)*314} 314`}
                strokeLinecap="round" transform="rotate(-90 60 60)" />
              <text x="60" y="55" textAnchor="middle" fill="var(--text)" fontSize="20" fontWeight="800" fontFamily="Syne">{user.usedCredits}</text>
              <text x="60" y="72" textAnchor="middle" fill="var(--muted)" fontSize="10" fontFamily="JetBrains Mono">of {user.credits}</text>
            </svg>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "var(--amber)" }}>{user.usedCredits}</div>
              <div style={{ fontSize: 10, color: "var(--muted)", fontFamily: "var(--mono)" }}>USED</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "var(--green)" }}>{user.credits - user.usedCredits}</div>
              <div style={{ fontSize: 10, color: "var(--muted)", fontFamily: "var(--mono)" }}>LEFT</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800 }}>{user.credits}</div>
              <div style={{ fontSize: 10, color: "var(--muted)", fontFamily: "var(--mono)" }}>TOTAL</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 16 }}>Quick Actions</div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {[
            { icon: "✨", label: "New Generation", desc: "Repurpose content" },
            { icon: "📅", label: "View Schedule", desc: "Manage posts" },
            { icon: "📊", label: "Analytics", desc: "Track performance" },
            { icon: "⚙️", label: "Settings", desc: "API keys & billing" },
          ].map((a, i) => (
            <div key={i} style={{ flex: "1 1 140px", padding: "16px", background: "var(--bg3)", borderRadius: 10, border: "1px solid var(--border)", cursor: "pointer", transition: "all 0.15s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "var(--amber)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{a.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 2 }}>{a.label}</div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>{a.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// HISTORY PAGE
// ============================================================
function HistoryPage({ toast }) {
  const [search, setSearch] = useState("");
  const filtered = HISTORY_DATA.filter(h => h.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="page">
      <div className="page-header">
        <h1>Generation History</h1>
        <p>All your past content generations</p>
      </div>
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "16px", borderBottom: "1px solid var(--border)", display: "flex", gap: 12, alignItems: "center" }}>
          <input className="form-input" placeholder="Search generations..." value={search} onChange={e => setSearch(e.target.value)} style={{ flex: 1, padding: "8px 12px" }} />
          <span className="badge badge-muted">{filtered.length} items</span>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>CONTENT</th>
              <th>DATE</th>
              <th>PLATFORMS</th>
              <th>CREDITS</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(item => (
              <tr key={item.id}>
                <td>
                  <div style={{ fontWeight: 600, maxWidth: 280 }}>{item.title}</div>
                </td>
                <td><span className="font-mono text-sm text-muted">{item.date}</span></td>
                <td>
                  <div style={{ display: "flex", gap: 4 }}>
                    {item.platforms.map(pid => (
                      <span key={pid} title={PLATFORMS.find(p=>p.id===pid)?.name} style={{ fontSize: 16 }}>
                        {PLATFORMS.find(p=>p.id===pid)?.emoji}
                      </span>
                    ))}
                  </div>
                </td>
                <td><span className="badge badge-amber">⚡ {item.credits}</span></td>
                <td><span className="badge badge-green">✓ Done</span></td>
                <td>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => toast.add("Content regenerating...")}>Regenerate</button>
                    <button className="btn btn-ghost btn-sm" onClick={() => toast.add("Copied!")}>Export</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================
// SCHEDULE PAGE
// ============================================================
function SchedulePage() {
  const days = Object.keys(SCHEDULE_DATA);
  const slotColors = { twitter: "slot-twitter", instagram: "slot-instagram", linkedin: "slot-linkedin", email: "slot-email", threads: "slot-twitter", youtube: "slot-linkedin" };

  return (
    <div className="page">
      <div className="page-header">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h1>Content Schedule</h1>
            <p>This week's publishing calendar</p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-ghost">← Prev Week</button>
            <button className="btn btn-primary">+ Schedule Post</button>
            <button className="btn btn-ghost">Next Week →</button>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
          {[
            { id: "twitter", label: "X / Twitter", cls: "slot-twitter" },
            { id: "instagram", label: "Instagram", cls: "slot-instagram" },
            { id: "linkedin", label: "LinkedIn", cls: "slot-linkedin" },
            { id: "email", label: "Email", cls: "slot-email" },
          ].map(p => (
            <div key={p.id} className={`schedule-slot ${p.cls}`} style={{ borderRadius: 6 }}>{p.label}</div>
          ))}
        </div>
        <div className="schedule-grid">
          {days.map(day => (
            <div key={day} className="schedule-day">
              <div className="day-label">{day}</div>
              <div className="day-slots" style={{ background: "var(--bg3)", borderRadius: 8 }}>
                {SCHEDULE_DATA[day].map((slot, i) => (
                  <div key={i} className={`schedule-slot ${slotColors[slot.platform] || "slot-twitter"}`}>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 9, marginBottom: 2 }}>{slot.time}</div>
                    <div>{slot.text}</div>
                  </div>
                ))}
                {SCHEDULE_DATA[day].length === 0 && (
                  <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--border)", fontSize: 20, cursor: "pointer" }}>+</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming */}
      <div className="card">
        <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 16 }}>Upcoming Posts</div>
        {[
          { platform: "twitter", emoji: "𝕏", time: "Mon 9:00 AM", title: "Hook post about React performance", color: "var(--blue)" },
          { platform: "linkedin", emoji: "💼", time: "Mon 12:00 PM", title: "Article: Why developers need to learn AI", color: "var(--green)" },
          { platform: "instagram", emoji: "📸", time: "Tue 11:00 AM", title: "Carousel: 10 tools every creator needs", color: "var(--purple)" },
          { platform: "email", emoji: "📧", time: "Wed 10:00 AM", title: "Newsletter: Weekly dev roundup #47", color: "var(--amber)" },
        ].map((post, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: i < 3 ? "1px solid var(--border)" : "" }}>
            <div style={{ width: 36, height: 36, background: "var(--bg3)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{post.emoji}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{post.title}</div>
              <div style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--mono)", marginTop: 2 }}>{post.time}</div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <button className="btn btn-ghost btn-sm">Edit</button>
              <button className="btn btn-danger btn-sm">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// PRICING PAGE
// ============================================================
function PricingPage({ user, toast }) {
  const plans = [
    {
      name: "Starter", price: "₹2,499", period: "/month", credits: 50, featured: false,
      features: ["50 credits/month", "6 platforms", "Claude AI (free)", "Basic scheduling", "Email support", "Export to CSV"],
    },
    {
      name: "Pro", price: "₹4,999", period: "/month", credits: 200, featured: true,
      features: ["200 credits/month", "All platforms", "Claude + OpenAI + Grok", "Full scheduling", "Priority support", "API access", "Custom tones", "Team workspace (3 seats)"],
    },
    {
      name: "Agency", price: "₹12,999", period: "/month", credits: 1000, featured: false,
      features: ["1000 credits/month", "All platforms", "All AI providers", "Advanced scheduling", "White-label", "API access", "10 team seats", "Analytics dashboard", "Dedicated support"],
    },
  ];

  return (
    <div className="page">
      <div className="page-header" style={{ textAlign: "center" }}>
        <div style={{ display: "inline-block", background: "rgba(245,166,35,0.1)", border: "1px solid rgba(245,166,35,0.3)", borderRadius: 20, padding: "4px 12px", fontSize: 11, fontFamily: "var(--mono)", color: "var(--amber)", marginBottom: 12 }}>CREDITS-BASED PRICING</div>
        <h1>Simple, transparent pricing</h1>
        <p>1 credit = 1 platform output. No surprises.</p>
      </div>

      <div className="grid-3" style={{ marginBottom: 32 }}>
        {plans.map((plan, i) => (
          <div key={i} className={`card pricing-card ${plan.featured ? "featured" : ""}`} style={{ border: "1px solid var(--border)" }}>
            {plan.featured && <div className="pricing-badge">POPULAR</div>}
            <div className="pricing-name">{plan.name}</div>
            <div className="pricing-price">{plan.price}</div>
            <div className="pricing-period">{plan.period} · {plan.credits} credits</div>
            <div className="divider" />
            <div className="pricing-features">
              {plan.features.map((f, j) => (
                <div key={j} className="pricing-feature">
                  <span className="feature-check">✓</span>
                  <span style={{ fontSize: 13 }}>{f}</span>
                </div>
              ))}
            </div>
            <button className={`btn w-full ${plan.featured ? "btn-primary" : "btn-ghost"}`}
              style={{ justifyContent: "center", marginTop: 8 }}
              onClick={() => { toast.add(`Redirecting to Stripe checkout for ${plan.name}...`); }}>
              {user.plan === plan.name ? "Current Plan ✓" : `Upgrade to ${plan.name}`}
            </button>
          </div>
        ))}
      </div>

      {/* Credit packs */}
      <div className="card">
        <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 4 }}>Top-up Credit Packs</div>
        <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 16 }}>Need more credits? Buy one-time packs anytime.</div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {[
            { credits: 20, price: "₹499" },
            { credits: 50, price: "₹999" },
            { credits: 150, price: "₹2,499" },
            { credits: 500, price: "₹6,999" },
          ].map((pack, i) => (
            <div key={i} style={{ flex: "1 1 140px", padding: "16px", background: "var(--bg3)", borderRadius: 10, border: "1px solid var(--border)", textAlign: "center", cursor: "pointer" }}
              onClick={() => toast.add(`Adding ${pack.credits} credits...`)}>
              <div style={{ fontSize: 24, fontWeight: 800, color: "var(--amber)" }}>⚡{pack.credits}</div>
              <div style={{ fontSize: 12, color: "var(--muted)", fontFamily: "var(--mono)", marginBottom: 8 }}>CREDITS</div>
              <div style={{ fontSize: 16, fontWeight: 800 }}>{pack.price}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// SETTINGS PAGE
// ============================================================
function SettingsPage({ user, setUser, toast }) {
  const [settings, setSettings] = useState({
    emailNotifs: true, weeklyReport: true, autoSchedule: false, defaultTone: "Professional",
    openaiKey: "", grokKey: "", twitterToken: "", linkedinToken: "",
  });

  const toggle = (key) => setSettings(s => ({ ...s, [key]: !s[key] }));

  return (
    <div className="page">
      <div className="page-header">
        <h1>Settings</h1>
        <p>Manage your account, API keys, and preferences</p>
      </div>

      <div className="grid-2" style={{ gap: 24, alignItems: "start" }}>
        <div>
          {/* Profile */}
          <div className="card settings-section" style={{ marginBottom: 16 }}>
            <div className="settings-title">Profile</div>
            <div className="settings-desc">Update your personal information</div>
            <div className="form-group">
              <label className="form-label">DISPLAY NAME</label>
              <input className="form-input" defaultValue={user.name} />
            </div>
            <div className="form-group">
              <label className="form-label">EMAIL</label>
              <input className="form-input" defaultValue={user.email} />
            </div>
            <button className="btn btn-primary" onClick={() => toast.add("Profile updated!")}>Save Changes</button>
          </div>

          {/* AI API Keys */}
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="settings-title">AI Providers</div>
            <div className="settings-desc">Add your own API keys for OpenAI and Grok</div>
            <div className="form-group">
              <label className="form-label">OPENAI API KEY</label>
              <input className="form-input" type="password" placeholder="sk-..." value={settings.openaiKey} onChange={e => setSettings(s => ({...s, openaiKey: e.target.value}))} />
            </div>
            <div className="form-group">
              <label className="form-label">GROK (XAI) API KEY</label>
              <input className="form-input" type="password" placeholder="xai-..." value={settings.grokKey} onChange={e => setSettings(s => ({...s, grokKey: e.target.value}))} />
            </div>
            <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 12 }}>🔒 Keys are encrypted and stored locally. Claude API is included with your plan.</div>
            <button className="btn btn-primary" onClick={() => toast.add("API keys saved securely!")}>Save Keys</button>
          </div>
        </div>

        <div>
          {/* Platform Connections */}
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="settings-title">Platform Connections</div>
            <div className="settings-desc">Connect social accounts for direct publishing</div>
            {[
              { name: "X / Twitter", emoji: "𝕏", connected: true, color: "var(--blue)" },
              { name: "LinkedIn", emoji: "💼", connected: true, color: "var(--green)" },
              { name: "Instagram", emoji: "📸", connected: false, color: "var(--purple)" },
              { name: "Threads", emoji: "🧵", connected: false, color: "var(--text)" },
              { name: "Mailchimp", emoji: "📧", connected: false, color: "var(--amber)" },
            ].map((p, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < 4 ? "1px solid var(--border)" : "" }}>
                <span style={{ fontSize: 20 }}>{p.emoji}</span>
                <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{p.name}</span>
                {p.connected
                  ? <span className="badge badge-green">✓ Connected</span>
                  : <button className="btn btn-ghost btn-sm" onClick={() => toast.add(`Connecting ${p.name}... (OAuth flow)`)}>Connect</button>
                }
              </div>
            ))}
          </div>

          {/* Preferences */}
          <div className="card">
            <div className="settings-title">Preferences</div>
            <div className="settings-desc">Customize your experience</div>
            {[
              { key: "emailNotifs", label: "Email Notifications", desc: "Get notified when generation completes" },
              { key: "weeklyReport", label: "Weekly Report", desc: "Receive weekly performance summary" },
              { key: "autoSchedule", label: "Auto-Schedule", desc: "AI picks optimal posting times" },
            ].map((pref, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: i < 2 ? "1px solid var(--border)" : "" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{pref.label}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)" }}>{pref.desc}</div>
                </div>
                <div className={`toggle ${settings[pref.key] ? "on" : ""}`} onClick={() => toggle(pref.key)} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  const toast = useToast();

  const nav = [
    { id: "dashboard", icon: "▦", label: "Dashboard" },
    { id: "generate", icon: "✨", label: "Generate" },
    { id: "history", icon: "📋", label: "History" },
    { id: "schedule", icon: "📅", label: "Schedule" },
    { id: "pricing", icon: "💳", label: "Pricing" },
    { id: "settings", icon: "⚙️", label: "Settings" },
  ];

  const credits = user ? user.credits - user.usedCredits : 0;
  const creditPct = user ? ((user.usedCredits / user.credits) * 100) : 0;

  const renderPage = () => {
    if (!user) return null;
    switch (page) {
      case "dashboard": return <DashboardPage user={user} />;
      case "generate": return <GeneratePage user={user} setUser={setUser} toast={toast} />;
      case "history": return <HistoryPage toast={toast} />;
      case "schedule": return <SchedulePage />;
      case "pricing": return <PricingPage user={user} toast={toast} />;
      case "settings": return <SettingsPage user={user} setUser={setUser} toast={toast} />;
      default: return <DashboardPage user={user} />;
    }
  };

  const pageTitles = {
    dashboard: "Dashboard", generate: "Generate Content", history: "History",
    schedule: "Schedule", pricing: "Pricing & Credits", settings: "Settings",
  };

  return (
    <>
      <style>{STYLES}</style>
      <ToastContainer toasts={toast.toasts} />

      {!user && <AuthModal onAuth={setUser} />}

      {user && (
        <div className="app">
          {/* Sidebar */}
          <aside className="sidebar">
            <div className="sidebar-logo">
              <div className="logo-text">RepurposeAI</div>
              <div className="logo-sub">CONTENT SUITE v2.0</div>
            </div>

            <nav className="sidebar-nav">
              <div className="nav-section-label">NAVIGATION</div>
              {nav.map(item => (
                <div key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => setPage(item.id)}>
                  <span className="nav-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </nav>

            <div style={{ padding: "0 12px" }}>
              <div className="credits-bar">
                <div className="credits-label">
                  <span>CREDITS</span>
                  <span>{credits} left</span>
                </div>
                <div className="credits-track">
                  <div className="credits-fill" style={{ width: `${100 - creditPct}%` }} />
                </div>
              </div>
              {credits < 10 && (
                <div style={{ padding: "8px 8px 4px", fontSize: 11, color: "var(--amber)", fontFamily: "var(--mono)" }}>
                  ⚡ Running low!{" "}
                  <span style={{ cursor: "pointer", textDecoration: "underline" }} onClick={() => setPage("pricing")}>Upgrade</span>
                </div>
              )}
            </div>

            <div className="sidebar-footer">
              <div className="user-card">
                <div className="user-avatar">{user.name[0]}</div>
                <div className="user-info">
                  <div className="user-name">{user.name}</div>
                  <div className="user-plan">{user.plan} Plan</div>
                </div>
                <span style={{ color: "var(--muted)", fontSize: 12, cursor: "pointer" }} onClick={() => setUser(null)}>↩</span>
              </div>
            </div>
          </aside>

          {/* Main */}
          <main className="main">
            <div className="topbar">
              <div className="topbar-title">{pageTitles[page]}</div>
              <div className="topbar-actions">
                <span className="badge badge-amber">⚡ {credits} credits</span>
                <button className="btn btn-primary btn-sm" onClick={() => setPage("generate")}>+ New Generation</button>
              </div>
            </div>
            {renderPage()}
          </main>
        </div>
      )}
    </>
  );
}
