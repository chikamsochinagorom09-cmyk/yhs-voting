<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Yeshua High School Portal</title>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;900&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary: #6b0f1a;
      --primary-light: #8b1a1a;
      --gold: #c9a84c;
      --bg: #fff0f0;
      --surface: #ffffff;
      --border: #f5c6c6;
      --text: #1a0a0a;
      --text-dim: #5a2a2a;
      --text-faint: #b07070;
      --shadow: 0 2px 16px rgba(107,15,26,0.08);
      --radius: 16px;
    }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'DM Sans', sans-serif; background: linear-gradient(135deg, #fff0f0 0%, #ffffff 50%, #fff0f0 100%); color: var(--text); min-height: 100vh; }

    /* HEADER */
    .header { background: linear-gradient(135deg, #7b0d1e, #a01c2e); position: sticky; top: 0; z-index: 100; box-shadow: 0 4px 20px rgba(123,13,30,0.3); }
    .header-inner { max-width: 1200px; margin: 0 auto; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; height: 64px; }
    .logo { display: flex; align-items: center; gap: 12px; cursor: pointer; text-decoration: none; }
    .logo-img { width: 40px; height: 40px; border-radius: 50%; object-fit: cover; border: 2px solid var(--primary); }
    .logo-text { font-family: 'Playfair Display', serif; font-size: 16px; font-weight: 700; color: white; line-height: 1.2; }
    .logo-sub { font-size: 10px; color: rgba(255,255,255,0.7); font-family: 'DM Sans', sans-serif; font-weight: 400; display: block; }
    .nav { display: flex; gap: 4px; align-items: center; }
    .nav-btn { background: none; border: none; padding: 8px 14px; border-radius: 10px; font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500; cursor: pointer; color: rgba(255,255,255,0.85); transition: all 0.2s; }
    .nav-btn:hover, .nav-btn.active { background: rgba(255,255,255,0.15); color: white; }
    .nav-btn.accent { background: rgba(255,255,255,0.2); color: white; border: 1px solid rgba(255,255,255,0.3); }
    .nav-btn.accent:hover { background: rgba(255,255,255,0.3); }
    .hamburger { display: none; background: none; border: none; font-size: 22px; cursor: pointer; }

    /* SIDEBAR */
    .layout { display: flex; max-width: 1200px; margin: 0 auto; padding: 24px; gap: 24px; }
    .sidebar { width: 220px; flex-shrink: 0; }
    .sidebar-menu { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; box-shadow: var(--shadow); position: sticky; top: 88px; }
    .sidebar-item { display: flex; align-items: center; gap: 10px; padding: 13px 16px; cursor: pointer; font-size: 13px; font-weight: 500; color: var(--text-dim); border-left: 3px solid transparent; transition: all 0.2s; }
    .sidebar-item:hover { background: #f8f9ff; color: var(--text); }
    .sidebar-item.active { background: linear-gradient(135deg, #fff0f0, #ffe0e0); color: #7b0d1e; border-left-color: #7b0d1e; font-weight: 600; }
    .sidebar-icon { font-size: 16px; width: 20px; text-align: center; }
    .sidebar-divider { height: 1px; background: var(--border); margin: 4px 0; }

    /* MAIN CONTENT */
    .content { flex: 1; min-width: 0; }
    .page { display: none; }
    .page.active { display: block; }

    /* CARDS */
    .card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 24px; box-shadow: var(--shadow); margin-bottom: 20px; }
    .card-title { font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 700; color: var(--text); margin-bottom: 4px; }
    .card-sub { font-size: 13px; color: var(--text-faint); margin-bottom: 16px; }

    /* DASHBOARD */
    .dashboard-header { background: linear-gradient(135deg, #7b0d1e 0%, #a01c2e 50%, #c0392b 100%); border-radius: var(--radius); padding: 32px; margin-bottom: 20px; color: white; position: relative; overflow: hidden; box-shadow: 0 8px 32px rgba(123,13,30,0.3); }
    .dashboard-header::before { content: '✝'; position: absolute; right: 24px; top: 50%; transform: translateY(-50%); font-size: 80px; opacity: 0.1; }
    .dashboard-greeting { font-size: 13px; opacity: 0.8; margin-bottom: 4px; }
    .dashboard-name { font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 700; margin-bottom: 4px; }
    .dashboard-motto { font-size: 13px; opacity: 0.7; font-style: italic; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 20px; }
    .stat-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; box-shadow: var(--shadow); text-align: center; }
    .stat-icon { font-size: 24px; margin-bottom: 8px; }
    .stat-num { font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 700; color: var(--primary); display: block; }
    .stat-label { font-size: 12px; color: var(--text-faint); font-weight: 500; }
    .quick-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 20px; }
    .quick-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; box-shadow: var(--shadow); cursor: pointer; transition: all 0.2s; text-align: center; }
    .quick-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(123,13,30,0.15); border-color: var(--primary); background: linear-gradient(135deg, #fff0f2, #ffffff); }
    .quick-icon { font-size: 32px; margin-bottom: 8px; display: block; }
    .quick-label { font-size: 13px; font-weight: 600; color: var(--text); }
    .quick-sub { font-size: 11px; color: var(--text-faint); margin-top: 2px; }

    /* DEVOTION */
    .devotion-card { background: linear-gradient(135deg, #fff0f0 0%, #ffffff 100%); border: 1px solid #f0c0c0; border-radius: var(--radius); padding: 28px; margin-bottom: 20px; box-shadow: 0 4px 20px rgba(123,13,30,0.08); }
    .devotion-verse { font-family: 'Playfair Display', serif; font-size: 20px; font-style: italic; color: var(--primary); line-height: 1.6; margin: 12px 0; }
    .devotion-ref { font-size: 13px; font-weight: 600; color: var(--gold); font-family: 'DM Mono', monospace; }
    .devotion-reflection { font-size: 14px; color: var(--text-dim); line-height: 1.7; margin-top: 12px; }

    /* ANNOUNCEMENTS */
    .announcement { border-left: 4px solid var(--primary); padding: 16px 20px; background: linear-gradient(135deg, #fff8f8, #ffffff); border-radius: 0 12px 12px 0; margin-bottom: 12px; box-shadow: var(--shadow); }
    .ann-title { font-weight: 600; font-size: 15px; margin-bottom: 4px; }
    .ann-date { font-size: 11px; color: var(--text-faint); font-family: 'DM Mono', monospace; margin-bottom: 8px; }
    .ann-body { font-size: 13px; color: var(--text-dim); line-height: 1.6; }
    .ann-badge { display: inline-block; padding: 2px 10px; border-radius: 20px; font-size: 10px; font-weight: 700; margin-left: 8px; }
    .ann-urgent { background: #fee2e2; color: #991b1b; }
    .ann-info { background: #dbeafe; color: #1e40af; }
    .ann-event { background: #d1fae5; color: #065f46; }

    /* TIMETABLE */
    .timetable { width: 100%; border-collapse: collapse; font-size: 13px; }
    .timetable th { background: var(--primary); color: white; padding: 12px 16px; text-align: left; font-weight: 600; }
    .timetable td { padding: 11px 16px; border-bottom: 1px solid var(--border); color: var(--text-dim); }
    .timetable tr:hover td { background: #f8f9ff; }
    .subject-tag { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; }
    .s-math { background: #dbeafe; color: #1e40af; }
    .s-english { background: #d1fae5; color: #065f46; }
    .s-science { background: #e0e7ff; color: #3730a3; }
    .s-social { background: #fef3c7; color: #92400e; }
    .s-agric { background: #dcfce7; color: #166534; }
    .s-ict { background: #f0fdf4; color: #15803d; }
    .s-bible { background: #fff5f5; color: #991b1b; }
    .s-pe { background: #fdf4ff; color: #7e22ce; }

    /* ASSIGNMENTS */
    .assignment { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 16px 20px; margin-bottom: 12px; display: flex; align-items: center; gap: 16px; box-shadow: var(--shadow); }
    .assign-check { width: 22px; height: 22px; border: 2px solid var(--border); border-radius: 6px; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: all 0.2s; }
    .assign-check.done { background: var(--primary); border-color: var(--primary); color: white; }
    .assign-info { flex: 1; }
    .assign-title { font-weight: 600; font-size: 14px; margin-bottom: 2px; }
    .assign-title.done { text-decoration: line-through; color: var(--text-faint); }
    .assign-meta { font-size: 12px; color: var(--text-faint); }
    .assign-due { font-family: 'DM Mono', monospace; font-size: 11px; padding: 3px 10px; border-radius: 20px; }
    .due-soon { background: #fee2e2; color: #991b1b; }
    .due-ok { background: #d1fae5; color: #065f46; }

    /* AI CHAT */
    .chat-container { height: calc(100vh - 200px); display: flex; flex-direction: column; }
    .chat-messages { flex: 1; overflow-y: auto; padding: 8px 0; display: flex; flex-direction: column; gap: 14px; }
    .chat-bubble { display: flex; gap: 10px; align-items: flex-start; }
    .chat-bubble.user { flex-direction: row-reverse; }
    .chat-avatar { width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 14px; flex-shrink: 0; }
    .chat-avatar.ai { background: linear-gradient(135deg, var(--primary), #c0392b); color: white; }
    .chat-avatar.user { background: var(--bg); border: 2px solid var(--border); }
    .chat-text { max-width: 75%; padding: 12px 16px; border-radius: 16px; font-size: 14px; line-height: 1.65; white-space: pre-wrap; }
    .chat-text.ai { background: var(--surface); border: 1px solid var(--border); border-radius: 4px 16px 16px 16px; color: var(--text); }
    .chat-text.user { background: linear-gradient(135deg, var(--primary), #c0392b); color: white; border-radius: 16px 4px 16px 16px; }
    .chat-input-row { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 10px 14px; display: flex; gap: 10px; align-items: flex-end; box-shadow: var(--shadow); margin-top: 12px; }
    .chat-input { flex: 1; border: none; outline: none; resize: none; font-family: 'DM Sans', sans-serif; font-size: 14px; color: var(--text); background: transparent; line-height: 1.5; max-height: 100px; }
    .chat-send { width: 36px; height: 36px; background: linear-gradient(135deg, var(--primary), #c0392b); border: none; border-radius: 10px; cursor: pointer; color: white; font-size: 16px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .chat-send:disabled { opacity: 0.4; cursor: not-allowed; }
    .chat-suggestions { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-bottom: 16px; }
    .chat-sug-btn { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 10px 14px; cursor: pointer; text-align: left; font-family: 'DM Sans', sans-serif; font-size: 12px; color: var(--text-dim); transition: all 0.2s; }
    .chat-sug-btn:hover { border-color: var(--primary); color: var(--primary); background: #fff5f5; }
    .typing-dots { display: flex; gap: 4px; padding: 14px 18px; }
    .dot { width: 7px; height: 7px; background: var(--text-faint); border-radius: 50%; animation: bounce 1.2s infinite; }
    .dot:nth-child(2) { animation-delay: 0.2s; }
    .dot:nth-child(3) { animation-delay: 0.4s; }
    @keyframes bounce { 0%,60%,100% { transform:translateY(0); } 30% { transform:translateY(-6px); } }

    /* NOTES */
    .notes-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
    .note-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; box-shadow: var(--shadow); cursor: pointer; transition: all 0.2s; }
    .note-card:hover { transform: translateY(-2px); border-color: var(--primary); }
    .note-icon { font-size: 28px; margin-bottom: 10px; display: block; }
    .note-title { font-weight: 700; font-size: 14px; margin-bottom: 4px; }
    .note-class { font-size: 11px; color: var(--text-faint); font-family: 'DM Mono', monospace; }

    /* LEADERBOARD */
    .leaderboard-item { display: flex; align-items: center; gap: 16px; padding: 14px 20px; background: var(--surface); border: 1px solid var(--border); border-radius: 12px; margin-bottom: 10px; box-shadow: var(--shadow); }
    .lb-rank { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; color: var(--text-faint); width: 32px; text-align: center; }
    .lb-rank.gold { color: #f59e0b; }
    .lb-rank.silver { color: #9ca3af; }
    .lb-rank.bronze { color: #b45309; }
    .lb-avatar { width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, var(--primary), #c0392b); display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; font-size: 14px; flex-shrink: 0; }
    .lb-info { flex: 1; }
    .lb-name { font-weight: 600; font-size: 14px; }
    .lb-class { font-size: 11px; color: var(--text-faint); font-family: 'DM Mono', monospace; }
    .lb-score { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; color: var(--primary); }
    .lb-bar { height: 4px; background: var(--border); border-radius: 2px; margin-top: 4px; }
    .lb-bar-fill { height: 100%; background: linear-gradient(90deg, var(--primary), #c0392b); border-radius: 2px; }

    /* FORUM */
    .forum-post { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 16px 20px; margin-bottom: 12px; box-shadow: var(--shadow); }
    .forum-header { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
    .forum-avatar { width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, var(--primary), #c0392b); display: flex; align-items: center; justify-content: center; color: white; font-size: 13px; font-weight: 700; }
    .forum-meta { flex: 1; }
    .forum-author { font-weight: 600; font-size: 13px; }
    .forum-time { font-size: 11px; color: var(--text-faint); font-family: 'DM Mono', monospace; }
    .forum-body { font-size: 14px; color: var(--text-dim); line-height: 1.65; margin-bottom: 10px; }
    .forum-actions { display: flex; gap: 16px; }
    .forum-action { background: none; border: none; font-size: 12px; color: var(--text-faint); cursor: pointer; display: flex; align-items: center; gap: 4px; font-family: 'DM Sans', sans-serif; }
    .forum-action:hover { color: var(--primary); }
    .forum-input { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; width: 100%; font-family: 'DM Sans', sans-serif; font-size: 14px; color: var(--text); resize: none; outline: none; margin-bottom: 10px; }
    .forum-input:focus { border-color: var(--primary); }

    /* BUTTONS */
    .btn { padding: 10px 20px; border-radius: 10px; font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 600; cursor: pointer; border: none; transition: all 0.2s; }
    .btn-primary { background: linear-gradient(135deg, #7b0d1e, #a01c2e); color: white; box-shadow: 0 4px 12px rgba(123,13,30,0.3); }
    .btn-primary:hover { background: linear-gradient(135deg, #a01c2e, #c0392b); transform: translateY(-1px); }
    .btn-outline { background: none; border: 1px solid var(--border); color: var(--text-dim); }
    .btn-outline:hover { border-color: var(--primary); color: var(--primary); }

    /* SECTION HEADER */
    .section-header { margin-bottom: 20px; }
    .section-title { font-family: 'Playfair Display', serif; font-size: 24px; font-weight: 700; margin-bottom: 4px; }
    .section-sub { font-size: 13px; color: var(--text-faint); }

    /* TOAST */
    .toast { position: fixed; bottom: 24px; right: 24px; background: var(--text); color: white; padding: 12px 20px; border-radius: 12px; font-size: 13px; z-index: 999; box-shadow: 0 8px 24px rgba(0,0,0,0.2); animation: slideUp 0.3s ease; }
    @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

    /* LOGIN */
    .login-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #7b0d1e 0%, #a01c2e 40%, #c0392b 70%, #e8a0a0 100%); }
    .login-card { background: rgba(255,255,255,0.97); border: 1px solid rgba(255,255,255,0.5); border-radius: 28px; padding: 48px; width: 100%; max-width: 420px; box-shadow: 0 32px 80px rgba(0,0,0,0.25); text-align: center; backdrop-filter: blur(20px); }
    .login-logo { width: 90px; height: 90px; border-radius: 50%; object-fit: cover; border: 3px solid white; margin: 0 auto 16px; display: block; box-shadow: 0 0 0 6px rgba(255,255,255,0.3), 0 8px 32px rgba(0,0,0,0.2); }
    .login-school { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 700; color: #7b0d1e; margin-bottom: 4px; }
    .login-motto { font-size: 12px; color: var(--text-faint); font-style: italic; margin-bottom: 32px; }
    .login-label { text-align: left; font-size: 11px; font-weight: 700; color: var(--text-faint); letter-spacing: 0.08em; display: block; margin-bottom: 6px; }
    .login-input { width: 100%; padding: 12px 16px; border: 1px solid var(--border); border-radius: 10px; font-family: 'DM Sans', sans-serif; font-size: 14px; color: var(--text); outline: none; margin-bottom: 14px; transition: border 0.2s; }
    .login-input:focus { border-color: var(--primary); }
    .login-btn { width: 100%; padding: 14px; background: linear-gradient(135deg, #7b0d1e, #a01c2e); color: white; border: none; border-radius: 12px; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700; cursor: pointer; margin-top: 4px; transition: all 0.2s; box-shadow: 0 4px 16px rgba(123,13,30,0.4); }
    .login-btn:hover { background: linear-gradient(135deg, #a01c2e, #c0392b); transform: translateY(-1px); box-shadow: 0 6px 20px rgba(123,13,30,0.5); }
    .login-error { color: #991b1b; font-size: 12px; margin-bottom: 10px; background: #fee2e2; padding: 8px 12px; border-radius: 8px; }

    /* RESPONSIVE */
    @media (max-width: 768px) {
      .layout { flex-direction: column; padding: 16px; }
      .sidebar { width: 100%; }
      .sidebar-menu { display: flex; overflow-x: auto; border-radius: 12px; }
      .sidebar-item { flex-direction: column; gap: 4px; padding: 10px 14px; white-space: nowrap; border-left: none; border-bottom: 3px solid transparent; font-size: 11px; }
      .sidebar-item.active { border-left: none; border-bottom-color: var(--primary); }
      .sidebar-divider { display: none; }
      .stats-grid { grid-template-columns: repeat(2, 1fr); }
      .quick-grid { grid-template-columns: repeat(2, 1fr); }
      .notes-grid { grid-template-columns: repeat(2, 1fr); }
      .chat-suggestions { grid-template-columns: 1fr; }
      .hamburger { display: block; }
    }
  </style>
</head>
<body>

<!-- LOGIN PAGE -->
<div id="loginPage" class="login-page" style="position:relative;overflow:hidden">
  <div style="position:absolute;top:-100px;left:-100px;width:400px;height:400px;background:rgba(255,255,255,0.05);border-radius:50%"></div>
  <div style="position:absolute;bottom:-150px;right:-100px;width:500px;height:500px;background:rgba(255,255,255,0.05);border-radius:50%"></div>
  <div style="position:absolute;top:50%;left:20px;width:200px;height:200px;background:rgba(255,255,255,0.04);border-radius:50%;transform:translateY(-50%)"></div>
  <div class="login-card">
    <img class="login-logo" src="data:image/jpeg;base64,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" alt="YHS Logo" id="loginLogo" />
    <div class="login-school">Yeshua High School</div>
    <div class="login-motto">"Jesus Our Perfect Example"</div>
    <label class="login-label">STUDENT ID</label>
    <input class="login-input" type="text" id="loginId" placeholder="e.g. YHS001" />
    <label class="login-label">PASSWORD</label>
    <input class="login-input" type="password" id="loginPass" placeholder="Enter your password" />
    <div class="login-error" id="loginError" style="display:none">Invalid Student ID or Password</div>
    <button class="login-btn" onclick="doLogin()">Login to Portal →</button>
    
  </div>
</div>

<!-- MAIN APP -->
<div id="mainApp" style="display:none">
  <header class="header">
    <div class="header-inner">
      <a class="logo" onclick="showPage('dashboard')">
        <img class="logo-img" src="data:image/jpeg;base64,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" alt="YHS" id="headerLogo" />
        <span class="logo-text">Yeshua High School<span class="logo-sub">Student Portal</span></span>
      </a>
      <nav class="nav">
        <button class="nav-btn" onclick="showPage('dashboard')">🏠 Home</button>
        <button class="nav-btn" onclick="showPage('assistant')">🤖 AI Assistant</button>
        <button class="nav-btn" onclick="showPage('voting')" id="votingNavBtn">🗳️ Vote</button>
        <button class="nav-btn accent" onclick="doLogout()">Logout</button>
      </nav>
    </div>
  </header>

  <div class="layout">
    <!-- SIDEBAR -->
    <aside class="sidebar">
      <div class="sidebar-menu">
        <div class="sidebar-item active" onclick="showPage('dashboard')" id="nav-dashboard">
          <span class="sidebar-icon">🏠</span> Dashboard
        </div>
        <div class="sidebar-item" onclick="showPage('devotion')" id="nav-devotion">
          <span class="sidebar-icon">🙏</span> Devotion
        </div>
        <div class="sidebar-item" onclick="showPage('announcements')" id="nav-announcements">
          <span class="sidebar-icon">📢</span> Announcements
        </div>
        <div class="sidebar-item" onclick="showPage('timetable')" id="nav-timetable">
          <span class="sidebar-icon">📅</span> Timetable
        </div>
        <div class="sidebar-item" onclick="showPage('assignments')" id="nav-assignments">
          <span class="sidebar-icon">📝</span> Assignments
        </div>
        <div class="sidebar-divider"></div>
        <div class="sidebar-item" onclick="showPage('notes')" id="nav-notes">
          <span class="sidebar-icon">📚</span> Study Notes
        </div>
        <div class="sidebar-item" onclick="showPage('assistant')" id="nav-assistant">
          <span class="sidebar-icon">🤖</span> AI Assistant
        </div>
        <div class="sidebar-item" onclick="showPage('leaderboard')" id="nav-leaderboard">
          <span class="sidebar-icon">🏆</span> Leaderboard
        </div>
        <div class="sidebar-item" onclick="showPage('forum')" id="nav-forum">
          <span class="sidebar-icon">💬</span> Forum
        </div>
        <div class="sidebar-divider"></div>
        <div class="sidebar-item" onclick="showPage('users')" id="nav-users" style="display:none"><span class="sidebar-icon">👑</span> Manage Users</div>
        <div class="sidebar-item" onclick="showPage('voting')" id="nav-voting">
          <span class="sidebar-icon">🗳️</span> E-Voting
        </div>
      </div>
    </aside>

    <!-- CONTENT -->
    <main class="content">

      <!-- DASHBOARD -->
      <div class="page active" id="page-dashboard">
        <div class="dashboard-header">
          <div class="dashboard-greeting">Welcome back 👋</div>
          <div class="dashboard-name" id="studentName">Student</div>
          <div class="dashboard-motto">Jesus Our Perfect Example</div>
        </div>
        <div class="stats-grid">
          <div class="stat-card"><div class="stat-icon">📝</div><span class="stat-num">3</span><span class="stat-label">Assignments Due</span></div>
          <div class="stat-card"><div class="stat-icon">📢</div><span class="stat-num">5</span><span class="stat-label">Announcements</span></div>
          <div class="stat-card"><div class="stat-icon">🏆</div><span class="stat-num">#4</span><span class="stat-label">Your Rank</span></div>
          <div class="stat-card"><div class="stat-icon">🗳️</div><span class="stat-num">12</span><span class="stat-label">Active Elections</span></div>
        </div>
        <div class="devotion-card">
          <div style="font-size:11px;font-weight:700;color:var(--gold);letter-spacing:0.1em;font-family:'DM Mono',monospace">✝ TODAY'S DEVOTION</div>
          <div class="devotion-verse">"I can do all things through Christ who strengthens me."</div>
          <div class="devotion-ref">Philippians 4:13</div>
          <div class="devotion-reflection">Start this day with confidence. Whatever challenge you face — exams, relationships, assignments — Christ gives you the strength to overcome. Trust Him today.</div>
        </div>
        <div class="section-header"><div class="section-title">Quick Access</div></div>
        <div class="quick-grid">
          <div class="quick-card" onclick="showPage('assistant')"><span class="quick-icon">🤖</span><div class="quick-label">AI Assistant</div><div class="quick-sub">Get homework help</div></div>
          <div class="quick-card" onclick="showPage('timetable')"><span class="quick-icon">📅</span><div class="quick-label">My Timetable</div><div class="quick-sub">View class schedule</div></div>
          <div class="quick-card" onclick="showPage('assignments')"><span class="quick-icon">📝</span><div class="quick-label">Assignments</div><div class="quick-sub">3 due this week</div></div>
          <div class="quick-card" onclick="showPage('notes')"><span class="quick-icon">📚</span><div class="quick-label">Study Notes</div><div class="quick-sub">All subjects</div></div>
          <div class="quick-card" onclick="showPage('leaderboard')"><span class="quick-icon">🏆</span><div class="quick-label">Leaderboard</div><div class="quick-sub">Top students</div></div>
          <div class="quick-card" onclick="showPage('voting')"><span class="quick-icon">🗳️</span><div class="quick-label">E-Voting</div><div class="quick-sub">Cast your vote</div></div>
        </div>
      </div>

      <!-- DEVOTION -->
      <div class="page" id="page-devotion">
        <div class="section-header"><div class="section-title">🙏 Daily Devotion</div><div class="section-sub">Start each day with God's Word</div></div>
        <div class="devotion-card">
          <div style="font-size:11px;font-weight:700;color:var(--gold);letter-spacing:0.1em;font-family:'DM Mono',monospace">✝ MONDAY — STRENGTH</div>
          <div class="devotion-verse">"I can do all things through Christ who strengthens me."</div>
          <div class="devotion-ref">Philippians 4:13</div>
          <div class="devotion-reflection">Whatever challenges you face today — difficult exams, tough relationships, or heavy assignments — remember that your strength comes from Christ. You are never alone in your struggles. Trust Him, lean on Him, and watch Him turn your weakness into victory. Today, choose faith over fear.</div>
        </div>
        <div class="card">
          <div class="card-title">This Week's Devotions</div>
          <div class="card-sub">Click on any day to read</div>
          <div id="devotionList"></div>
        </div>
        <div class="card">
          <div class="card-title">🎵 Worship Songs for the Week</div>
          <div class="card-sub">Songs to lift your spirit</div>
          <div id="worshipList"></div>
        </div>
      </div>

      <!-- ANNOUNCEMENTS -->
      <div class="page" id="page-announcements">
        <div class="section-header"><div class="section-title">📢 Announcements</div><div class="section-sub">Important updates from the school</div></div>
        <div id="announcementList"></div>
      </div>

      <!-- TIMETABLE -->
      <div class="page" id="page-timetable">
        <div class="section-header"><div class="section-title">📅 Class Timetable</div><div class="section-sub">Your weekly schedule</div></div>
        <div class="card" style="overflow-x:auto">
          <div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap">
            <button class="btn btn-primary" id="classBtn" onclick="switchClass(this,'JSS1A')">JSS 1A</button>
            <button class="btn btn-outline" onclick="switchClass(this,'JSS2A')">JSS 2A</button>
            <button class="btn btn-outline" onclick="switchClass(this,'JSS3A')">JSS 3A</button>
            <button class="btn btn-outline" onclick="switchClass(this,'SS1A')">SS 1A</button>
            <button class="btn btn-outline" onclick="switchClass(this,'SS2A')">SS 2A</button>
            <button class="btn btn-outline" onclick="switchClass(this,'SS3A')">SS 3A</button>
          </div>
          <table class="timetable" id="timetableTable"></table>
        </div>
      </div>

      <!-- ASSIGNMENTS -->
      <div class="page" id="page-assignments">
        <div class="section-header"><div class="section-title">📝 Assignments</div><div class="section-sub">Track your homework and submissions</div></div>
        <div class="card">
          <div style="display:flex;gap:8px;margin-bottom:16px">
            <button class="btn btn-primary" onclick="filterAssign('all')">All</button>
            <button class="btn btn-outline" onclick="filterAssign('pending')">Pending</button>
            <button class="btn btn-outline" onclick="filterAssign('done')">Completed</button>
          </div>
          <div id="assignmentList"></div>
        </div>
      </div>

      <!-- NOTES -->
      <div class="page" id="page-notes">
        <div class="section-header"><div class="section-title">📚 Study Notes</div><div class="section-sub">All subjects by department — JSS Core, Science, Art & Commercial</div></div>
        <div style="margin-bottom:16px;display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="filterNotes('all',this)">All</button>
          <button class="btn btn-outline" onclick="filterNotes('Core',this)">📚 JSS Core</button>
          <button class="btn btn-outline" onclick="filterNotes('Science',this)">🔬 Science</button>
          <button class="btn btn-outline" onclick="filterNotes('Art',this)">🎨 Art</button>
          <button class="btn btn-outline" onclick="filterNotes('Commercial',this)">💼 Commercial</button>
        </div>
        <div class="notes-grid" id="notesList"></div>
      </div>

      <!-- AI ASSISTANT -->
      <div class="page" id="page-assistant">
        <div class="section-header"><div class="section-title">🤖 YHS AI Assistant</div><div class="section-sub">Powered by AI · Ask anything — homework, Bible verses, motivation</div></div>
        <div class="chat-container">
          <div id="chatMessages" class="chat-messages">
            <div class="chat-bubble">
              <div class="chat-avatar ai">✝</div>
              <div class="chat-text ai">Shalom! 👋 I'm your YHS AI Assistant. I'm here to help you with homework, Bible verses, study tips, and motivation. How can I help you today?</div>
            </div>
          </div>
          <div id="chatSuggestions" class="chat-suggestions">
            <button class="chat-sug-btn" onclick="sendSug(this)">📐 Help with Maths homework</button>
            <button class="chat-sug-btn" onclick="sendSug(this)">📖 Give me a Bible verse for today</button>
            <button class="chat-sug-btn" onclick="sendSug(this)">💪 Give me a motivational message</button>
            <button class="chat-sug-btn" onclick="sendSug(this)">🎓 Tips for passing exams</button>
          </div>
          <div class="chat-input-row">
            <textarea class="chat-input" id="chatInput" rows="1" placeholder="Ask me anything..." onkeydown="handleChatKey(event)"></textarea>
            <button class="chat-send" id="chatSendBtn" onclick="sendChat()">➤</button>
          </div>
        </div>
      </div>

      <!-- LEADERBOARD -->
      <div class="page" id="page-leaderboard">
        <div class="section-header"><div class="section-title">🏆 Student Leaderboard</div><div class="section-sub">Top performing students this term</div></div>
        <div class="card">
          <div id="leaderboardList"></div>
        </div>
      </div>

      <!-- FORUM -->
      <div class="page" id="page-forum">
        <div class="section-header"><div class="section-title">💬 Student Forum</div><div class="section-sub">Share, discuss and support each other</div></div>
        <div class="card">
          <textarea class="forum-input" id="forumInput" rows="3" placeholder="Share something with your fellow students..."></textarea>
          <button class="btn btn-primary" onclick="postForum()">Post →</button>
        </div>
        <div id="forumPosts"></div>
      </div>

      <!-- VOTING -->
      <div class="page" id="page-users">
        <div class="section-header"><div class="section-title">👑 Manage Users</div><div class="section-sub">Create logins — every person gets their own ID and password</div></div>
        <div class="card">
          <select id="uRole" class="forum-input"><option value="student">Students</option><option value="teacher">Teachers</option></select>
          <input id="uClass" class="forum-input" placeholder="Class for students (e.g. SS2A) · Subject for teachers" />
          <input id="uStart" type="number" class="forum-input" value="1" placeholder="Start numbering from" />
          <textarea id="uNames" class="forum-input" rows="8" placeholder="One full name per line"></textarea>
          <input id="uAdminPass" type="password" class="forum-input" placeholder="Your admin password" />
          <button class="btn btn-primary" onclick="createUsers()">Create accounts →</button>
        </div>
        <div class="card" id="uResult" style="display:none;overflow-x:auto">
          <div class="card-title">New logins</div>
          <div class="card-sub">⚠️ Save this list now. Passwords are scrambled in the database and cannot be shown again.</div>
          <table class="timetable" id="uTable"></table>
          <div style="margin-top:14px;display:flex;gap:8px"><button class="btn btn-primary" onclick="downloadCsv()">⬇ Download CSV</button><button class="btn btn-outline" onclick="window.print()">🖨 Print</button></div>
        </div>
      </div>

      <div class="page" id="page-voting">
        <div class="section-header"><div class="section-title">🗳️ E-Voting</div><div class="section-sub">Cast your vote for school prefects</div></div>
        <div class="card" style="text-align:center;padding:40px">
          <div style="font-size:48px;margin-bottom:16px">🗳️</div>
          <div class="card-title">Yeshua High School E-Voting Portal</div>
          <p style="color:var(--text-dim);font-size:14px;margin:12px 0 24px">Cast your vote for the school prefects. Your vote is secure and anonymous.</p>
          <a href="https://yhs-voting.vercel.app" target="_blank" class="btn btn-primary" style="text-decoration:none;display:inline-block;padding:14px 32px;font-size:15px">Open Voting Portal →</a>
        </div>
      </div>

    </main>
  </div>
</div>

<div class="toast" id="toast" style="display:none"></div>

<script>
// ========== DATA ==========

const ANNOUNCEMENTS = [
  { title: "End of Term Examination", badge: "urgent", badgeLabel: "URGENT", date: "April 10, 2025", body: "End of term examinations will commence on April 28th, 2025. All students are advised to begin preparation immediately. Timetables will be shared next week." },
  { title: "Inter-House Sports Competition", badge: "event", badgeLabel: "EVENT", date: "April 8, 2025", body: "The annual inter-house sports competition holds on April 19th. All students are encouraged to participate. Practice sessions begin this Monday after school." },
  { title: "School Fees Reminder", badge: "info", badgeLabel: "INFO", date: "April 5, 2025", body: "Parents are reminded that second term school fees are due by April 20th. Late payment attracts a surcharge of ₦5,000." },
  { title: "Chapel Service — Special Guest", badge: "event", badgeLabel: "EVENT", date: "April 3, 2025", body: "We will be hosting Pastor Emmanuel Obi this Friday for a special chapel service. Attendance is compulsory for all students." },
  { title: "Library Hours Extended", badge: "info", badgeLabel: "INFO", date: "March 30, 2025", body: "The school library will now be open from 7am to 7pm Monday through Friday to support students preparing for exams." },
];

const TIMETABLES = {
  JSS1A: [
    ["8:00-8:45", "Mathematics", "9:00-9:45", "English Language", "10:00-10:45", "Basic Science", "11:00-11:45", "Social Studies"],
    ["8:00-8:45", "English Language", "9:00-9:45", "Mathematics", "10:00-10:45", "Agric Science", "11:00-11:45", "Bible Knowledge"],
    ["8:00-8:45", "Basic Science", "9:00-9:45", "ICT", "10:00-10:45", "Mathematics", "11:00-11:45", "Physical Education"],
    ["8:00-8:45", "Social Studies", "9:00-9:45", "English Language", "10:00-10:45", "Agric Science", "11:00-11:45", "Mathematics"],
    ["8:00-8:45", "Bible Knowledge", "9:00-9:45", "Basic Science", "10:00-10:45", "English Language", "11:00-11:45", "ICT"],
  ],
  SS2A: [
    ["8:00-8:45", "Further Maths", "9:00-9:45", "English Language", "10:00-10:45", "Physics", "11:00-11:45", "Chemistry"],
    ["8:00-8:45", "Mathematics", "9:00-9:45", "Biology", "10:00-10:45", "Further Maths", "11:00-11:45", "Economics"],
    ["8:00-8:45", "Physics", "9:00-9:45", "Chemistry", "10:00-10:45", "Mathematics", "11:00-11:45", "Bible Knowledge"],
    ["8:00-8:45", "Economics", "9:00-9:45", "English Language", "10:00-10:45", "Biology", "11:00-11:45", "Further Maths"],
    ["8:00-8:45", "Bible Knowledge", "9:00-9:45", "Physics", "10:00-10:45", "English Language", "11:00-11:45", "Mathematics"],
  ],
};

const ASSIGNMENTS = [
  { id: 1, title: "Mathematics — Quadratic Equations (Exercise 5.3)", subject: "Mathematics", due: "Apr 15", urgent: true, done: false },
  { id: 2, title: "English — Write a formal letter to your principal", subject: "English", due: "Apr 17", urgent: false, done: false },
  { id: 3, title: "Physics — Complete Chapter 8 questions", subject: "Physics", due: "Apr 18", urgent: false, done: false },
  { id: 4, title: "Chemistry — Periodic table worksheet", subject: "Chemistry", due: "Apr 12", urgent: true, done: false },
  { id: 5, title: "Bible Knowledge — Summarize Acts Chapter 2", subject: "Bible Knowledge", due: "Apr 20", urgent: false, done: true },
];

const NOTES = [
  // ===== JSS CORE (All Students) =====
  { icon: "📐", title: "Mathematics", topics: ["Algebra", "Geometry", "Statistics", "Number Theory"], level: "JSS", dept: "Core" },
  { icon: "📖", title: "English Language", topics: ["Essay Writing", "Comprehension", "Grammar", "Summary"], level: "JSS", dept: "Core" },
  { icon: "🔬", title: "Basic Science", topics: ["Matter", "Energy", "Living Things", "Environment"], level: "JSS", dept: "Core" },
  { icon: "🔧", title: "Basic Technology", topics: ["Workshop Practice", "Electronics", "Woodwork", "Metalwork"], level: "JSS", dept: "Core" },
  { icon: "🌍", title: "Social Studies", topics: ["Family", "Community", "Government", "National Values"], level: "JSS", dept: "Core" },
  { icon: "✝️", title: "Christian Religious Studies (CRS)", topics: ["Old Testament", "New Testament", "Epistles", "Acts"], level: "JSS", dept: "Core" },
  { icon: "☪️", title: "Islamic Religious Studies (IRS)", topics: ["Quran", "Hadith", "Islamic History", "Pillars"], level: "JSS", dept: "Core" },
  { icon: "🏛️", title: "Civic Education", topics: ["Democracy", "Human Rights", "Citizenship", "National Values"], level: "JSS", dept: "Core" },
  { icon: "💻", title: "Computer Studies", topics: ["MS Office", "Internet", "Programming", "Hardware"], level: "JSS", dept: "Core" },
  { icon: "🌾", title: "Agricultural Science", topics: ["Crop Production", "Animal Husbandry", "Soil Science"], level: "JSS", dept: "Core" },
  { icon: "🏠", title: "Home Economics", topics: ["Food & Nutrition", "Clothing", "Home Management"], level: "JSS", dept: "Core" },
  { icon: "🎨", title: "Fine Art", topics: ["Drawing", "Painting", "Sculpture", "Art History"], level: "JSS", dept: "Core" },
  { icon: "🎵", title: "Music", topics: ["Music Theory", "Notation", "African Music", "Instruments"], level: "JSS", dept: "Core" },
  { icon: "🏃", title: "Physical Education", topics: ["Athletics", "Team Sports", "Health Education", "Games"], level: "JSS", dept: "Core" },
  { icon: "🇫🇷", title: "French", topics: ["Grammar", "Vocabulary", "Oral French", "Comprehension"], level: "JSS", dept: "Core" },
  { icon: "🗣️", title: "Yoruba", topics: ["Grammar", "Oral", "Comprehension", "Literature"], level: "JSS", dept: "Core" },
  { icon: "🗣️", title: "Igbo", topics: ["Grammar", "Oral", "Comprehension", "Vocabulary"], level: "JSS", dept: "Core" },
  { icon: "📋", title: "Business Studies", topics: ["Office Practice", "Keyboarding", "Commerce Basics"], level: "JSS", dept: "Core" },
  { icon: "📜", title: "History", topics: ["Pre-colonial Nigeria", "Independence", "Civil War"], level: "JSS", dept: "Core" },

  // ===== SS CORE (All SS Students) =====
  { icon: "📐", title: "Mathematics", topics: ["Algebra", "Trigonometry", "Statistics", "Calculus Intro"], level: "SS", dept: "Core" },
  { icon: "📖", title: "English Language", topics: ["Essay Writing", "Comprehension", "Oral English", "Summary"], level: "SS", dept: "Core" },
  { icon: "🏛️", title: "Civic Education", topics: ["Democracy", "Human Rights", "Rule of Law", "Governance"], level: "SS", dept: "Core" },
  { icon: "✝️", title: "CRS", topics: ["Old Testament", "New Testament", "Epistles", "Church History"], level: "SS", dept: "Core" },
  { icon: "☪️", title: "IRS", topics: ["Quran", "Hadith", "Islamic Jurisprudence", "History"], level: "SS", dept: "Core" },

  // ===== SCIENCE DEPARTMENT =====
  { icon: "📐", title: "Further Mathematics", topics: ["Calculus", "Matrices", "Complex Numbers", "Vectors", "Mechanics"], level: "SS", dept: "Science" },
  { icon: "⚗️", title: "Chemistry", topics: ["Periodic Table", "Acids & Bases", "Organic Chemistry", "Electrolysis", "Kinetics"], level: "SS", dept: "Science" },
  { icon: "🔭", title: "Physics", topics: ["Mechanics", "Electricity", "Waves", "Optics", "Thermodynamics", "Modern Physics"], level: "SS", dept: "Science" },
  { icon: "🌿", title: "Biology", topics: ["Cell Biology", "Genetics", "Ecology", "Reproduction", "Evolution"], level: "SS", dept: "Science" },
  { icon: "🌾", title: "Agricultural Science", topics: ["Crop Production", "Animal Husbandry", "Soil Science", "Farm Management"], level: "SS", dept: "Science" },
  { icon: "💻", title: "Computer Studies", topics: ["Programming", "Database", "Networking", "Software Development"], level: "SS", dept: "Science" },
  { icon: "💾", title: "Data Processing", topics: ["Database", "Spreadsheets", "Data Types", "File Management"], level: "SS", dept: "Science" },
  { icon: "🗺️", title: "Geography", topics: ["Map Reading", "Climate", "Population", "Nigeria Geography", "Geomorphology"], level: "SS", dept: "Science" },

  // ===== ART DEPARTMENT =====
  { icon: "📚", title: "Literature in English", topics: ["Prose", "Poetry", "Drama", "Set Texts", "Criticism"], level: "SS", dept: "Art" },
  { icon: "🏛️", title: "Government", topics: ["Democracy", "Constitution", "Political Parties", "Legislature", "International Relations"], level: "SS", dept: "Art" },
  { icon: "📜", title: "History", topics: ["Pre-colonial Nigeria", "Colonial Era", "Independence", "Civil War", "World History"], level: "SS", dept: "Art" },
  { icon: "🗺️", title: "Geography", topics: ["Map Reading", "Climate", "Population", "Nigeria Geography", "Economic Geography"], level: "SS", dept: "Art" },
  { icon: "🇫🇷", title: "French", topics: ["Advanced Grammar", "Oral French", "Comprehension", "Translation", "Literature"], level: "SS", dept: "Art" },
  { icon: "🗣️", title: "Yoruba", topics: ["Advanced Grammar", "Oral", "Literature", "Composition"], level: "SS", dept: "Art" },
  { icon: "🗣️", title: "Igbo", topics: ["Advanced Grammar", "Oral", "Literature", "Composition"], level: "SS", dept: "Art" },
  { icon: "🗣️", title: "Hausa", topics: ["Advanced Grammar", "Oral", "Literature", "Composition"], level: "SS", dept: "Art" },
  { icon: "🎨", title: "Fine Art", topics: ["Drawing", "Painting", "Sculpture", "Graphic Design", "Art History"], level: "SS", dept: "Art" },
  { icon: "🎵", title: "Music", topics: ["Music Theory", "Harmony", "African Music", "Instruments", "Composition"], level: "SS", dept: "Art" },
  { icon: "📸", title: "Photography", topics: ["Camera Basics", "Composition", "Lighting", "Darkroom", "Digital Photography"], level: "SS", dept: "Art" },
  { icon: "🎨", title: "Bleaching & Dyeing", topics: ["Tie & Dye", "Batik", "Colour Theory", "Fabric Treatment"], level: "SS", dept: "Art" },
  { icon: "👗", title: "Garment Making", topics: ["Sewing", "Pattern Making", "Textile", "Fashion Design"], level: "SS", dept: "Art" },
  { icon: "🏠", title: "Home Economics", topics: ["Food & Nutrition", "Clothing", "Home Management", "Child Development"], level: "SS", dept: "Art" },
  { icon: "🏃", title: "Physical Education", topics: ["Athletics", "Team Sports", "Health Education", "Games Rules"], level: "SS", dept: "Art" },
  { icon: "✏️", title: "Technical Drawing", topics: ["Geometric Drawing", "Orthographic Projection", "Isometric Drawing"], level: "SS", dept: "Art" },
  { icon: "🤲", title: "Islamic Studies", topics: ["Quran Recitation", "Fiqh", "Islamic History", "Tafsir"], level: "SS", dept: "Art" },

  // ===== COMMERCIAL DEPARTMENT =====
  { icon: "💰", title: "Economics", topics: ["Demand & Supply", "Market Structure", "National Income", "International Trade", "Monetary Policy"], level: "SS", dept: "Commercial" },
  { icon: "📊", title: "Financial Accounting", topics: ["Trial Balance", "Balance Sheet", "Profit & Loss", "Ledger", "Cash Book", "Final Accounts"], level: "SS", dept: "Commercial" },
  { icon: "🛒", title: "Commerce", topics: ["Trade", "Banking", "Insurance", "Transport", "Warehousing", "Advertising"], level: "SS", dept: "Commercial" },
  { icon: "📋", title: "Office Practice", topics: ["Filing", "Reception", "Office Equipment", "Communication"], level: "SS", dept: "Commercial" },
  { icon: "⌨️", title: "Typewriting/Keyboarding", topics: ["Keyboard Skills", "Speed", "Accuracy", "Document Production"], level: "SS", dept: "Commercial" },
  { icon: "✍️", title: "Shorthand", topics: ["Pitman Shorthand", "Speed Writing", "Transcription", "Dictation"], level: "SS", dept: "Commercial" },
  { icon: "💻", title: "Computer Studies", topics: ["MS Office", "Accounting Software", "Spreadsheets", "Business Applications"], level: "SS", dept: "Commercial" },
  { icon: "💾", title: "Data Processing", topics: ["Database", "Spreadsheets", "Business Data", "File Management"], level: "SS", dept: "Commercial" },
  { icon: "🏛️", title: "Government", topics: ["Democracy", "Constitution", "Business Law", "Legislature"], level: "SS", dept: "Commercial" },
  { icon: "🗺️", title: "Geography", topics: ["Economic Geography", "Trade Routes", "Resources", "Population"], level: "SS", dept: "Commercial" },
  { icon: "📚", title: "Literature in English", topics: ["Prose", "Poetry", "Drama", "Business Communication"], level: "SS", dept: "Commercial" },
];

const LEADERBOARD = [
  { name: "Adaeze Okafor", class: "SS2A", score: 98, initials: "AO" },
  { name: "Emeka Nwosu", class: "SS1A", score: 95, initials: "EN" },
  { name: "Fatima Bello", class: "SS3A", score: 93, initials: "FB" },
  { name: "Chikamso Chinagorom", class: "SS2A", score: 91, initials: "CC" },
  { name: "David Okonkwo", class: "JSS3A", score: 89, initials: "DO" },
  { name: "Peace Ugwu", class: "SS1A", score: 87, initials: "PU" },
  { name: "Samuel Balogun", class: "SS2A", score: 85, initials: "SB" },
  { name: "Ruth Olawale", class: "JSS3A", score: 84, initials: "RO" },
];

const DEVOTIONS = [
  { day: "Monday", theme: "Strength", verse: '"I can do all things through Christ who strengthens me."', ref: "Philippians 4:13" },
  { day: "Tuesday", theme: "Wisdom", verse: '"If any of you lacks wisdom, let him ask God, who gives generously."', ref: "James 1:5" },
  { day: "Wednesday", theme: "Courage", verse: '"Be strong and courageous. Do not be afraid; do not be discouraged."', ref: "Joshua 1:9" },
  { day: "Thursday", theme: "Hope", verse: '"For I know the plans I have for you, plans to prosper you and not to harm you."', ref: "Jeremiah 29:11" },
  { day: "Friday", theme: "Excellence", verse: '"Whatever you do, work heartily, as for the Lord and not for men."', ref: "Colossians 3:23" },
];

const WORSHIP = ["Way Maker — Sinach", "Oceans — Hillsong United", "Goodness of God — Bethel Music", "What a Beautiful Name — Hillsong", "So Will I — Hillsong United"];

const FORUM_DATA = [
  { author: "Adaeze O.", initials: "AO", time: "2 hours ago", body: "Has anyone finished the Physics assignment on Chapter 8? I'm stuck on question 5 about wave frequency 🙏", likes: 4 },
  { author: "Emeka N.", initials: "EN", time: "3 hours ago", body: "The Bible Knowledge class today was so inspiring! Pastor's teaching on Acts 2 really touched my heart. Remember: 'They devoted themselves to the apostles' teaching and to fellowship' (Acts 2:42)", likes: 8 },
  { author: "Fatima B.", initials: "FB", time: "5 hours ago", body: "Reminder to everyone — Library is open till 7pm this week! Great time to study for the upcoming exams. I'll be there from 4pm 📚", likes: 12 },
];

// ========== STATE ==========
let currentStudent = null;
let chatMessages = [];
let chatLoading = false;
let assignments = [...ASSIGNMENTS];
let forumPosts = [...FORUM_DATA];
let currentClass = 'JSS1A';

const API_KEY = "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";
const SYSTEM_PROMPT = `You are the official AI Assistant for Yeshua High School, Nigeria. Your name is "YHS Assistant". You help secondary school students (JSS1-SS3) with: homework, academic questions, Bible verses, Christian devotions, motivational messages, study tips, and school-related questions. Be warm, encouraging, and faith-based. School motto: "Jesus Our Perfect Example". Always end with a short encouraging note or Bible verse when appropriate.`;

// ========== LOGIN ==========
const SUPA_URL = "https://neuqtxqgobqayljgrtgv.supabase.co";
const SUPA_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ldXF0eHFnb2JxYXlsamdydGd2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE1ODU0MzQsImV4cCI6MjA4NzE2MTQzNH0.jMRG0kk_UMhrRQOjD4-H8L-IZ4gbk1Bdm5kaWvNyEf4";

async function rpc(fn, args) {
  const r = await fetch(SUPA_URL + "/rest/v1/rpc/" + fn, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: SUPA_KEY, Authorization: "Bearer " + SUPA_KEY },
    body: JSON.stringify(args)
  });
  const d = await r.json();
  if (!r.ok) throw new Error(d.message || "Request failed");
  return d;
}

function enterPortal(u) {
  currentStudent = u;
  isAdmin = u.role === 'admin';
  isTeacher = u.role === 'teacher';
  localStorage.setItem('yhs_session', JSON.stringify(u));
  document.getElementById('loginPage').style.display = 'none';
  document.getElementById('mainApp').style.display = 'block';
  document.getElementById('studentName').textContent = u.name + (isAdmin ? ' 👑 Admin' : isTeacher ? ' 📝 Teacher' : '');
  document.getElementById('nav-users').style.display = isAdmin ? 'flex' : 'none';
  renderAll();
}

async function doLogin() {
  const id = document.getElementById('loginId').value.trim();
  const pass = document.getElementById('loginPass').value;
  const err = document.getElementById('loginError');
  const fail = m => { err.textContent = m; err.style.display = 'block'; };
  let rows;
  try { rows = await rpc('portal_login', { p_id: id, p_pass: pass }); }
  catch (e) { fail('Could not reach the server: ' + e.message); return; }
  if (!rows.length) { fail('Invalid Student ID or Password'); return; }
  try { err.style.display = 'none'; enterPortal(rows[0]); }
  catch (e) { fail('Login worked but the page failed to load: ' + e.message); }
}

document.getElementById('loginPass').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });

function doLogout() {
  currentStudent = null;
  isTeacher = false;
  isAdmin = false;
  localStorage.removeItem('yhs_session');
  document.getElementById('mainApp').style.display = 'none';
  document.getElementById('loginPage').style.display = 'flex';
  document.getElementById('loginId').value = '';
  document.getElementById('loginPass').value = '';
}

// Restore session on page load
// Restore saved session on page load
window.addEventListener('load', () => {
  try {
    const u = JSON.parse(localStorage.getItem('yhs_session') || 'null');
    if (u && u.id && u.role) enterPortal(u);
  } catch (e) { localStorage.removeItem('yhs_session'); }
});

// ===== ADMIN: CREATE USERS =====
let lastCreated = [];
function randPass() {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  const a = new Uint32Array(8); crypto.getRandomValues(a);
  return Array.from(a, x => chars[x % chars.length]).join('');
}
async function createUsers() {
  const role = document.getElementById('uRole').value;
  const extra = document.getElementById('uClass').value.trim();
  const start = parseInt(document.getElementById('uStart').value) || 1;
  const adminPass = document.getElementById('uAdminPass').value;
  const names = document.getElementById('uNames').value.split('\n').map(n => n.trim()).filter(Boolean);
  if (!names.length || !adminPass) { showToast('Enter the names and your admin password'); return; }
  const prefix = role === 'teacher' ? 'TCH' : 'YHS';
  const users = names.map((n, i) => ({
    id: prefix + String(start + i).padStart(3, '0'), name: n, role,
    class_name: role === 'student' ? extra : null, subject: role === 'teacher' ? extra : null,
    password: randPass()
  }));
  try {
    await rpc('portal_admin_create', { p_admin_id: currentStudent.id, p_admin_pass: adminPass, p_users: users });
    lastCreated = users;
    document.getElementById('uTable').innerHTML = '<tr><th>ID</th><th>Name</th><th>Password</th></tr>' +
      users.map(u => `<tr><td>${u.id}</td><td>${u.name}</td><td style="font-family:'DM Mono',monospace">${u.password}</td></tr>`).join('');
    document.getElementById('uResult').style.display = 'block';
    document.getElementById('uAdminPass').value = '';
    showToast(users.length + ' accounts created ✅');
  } catch (e) { showToast('Failed: ' + e.message); }
}
function downloadCsv() {
  const rows = [['ID', 'Name', 'Role', 'Class/Subject', 'Password'], ...lastCreated.map(u => [u.id, u.name, u.role, u.class_name || u.subject || '', u.password])];
  const csv = rows.map(r => r.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = 'yhs-logins.csv'; a.click();
}

// ========== NAVIGATION ==========
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  const nav = document.getElementById('nav-' + name);
  if (nav) nav.classList.add('active');
}

// ========== RENDER ==========
function renderAll() {
  renderAnnouncements();
  renderTimetable('JSS1A');
  renderAssignments('all');
  renderNotes();
  renderLeaderboard();
  renderDevotions();
  renderForum();
}

function renderAnnouncements() {
  const el = document.getElementById('announcementList');
  el.innerHTML = ANNOUNCEMENTS.map(a => `
    <div class="announcement">
      <div class="ann-title">${a.title} <span class="ann-badge ann-${a.badge}">${a.badgeLabel}</span></div>
      <div class="ann-date">${a.date}</div>
      <div class="ann-body">${a.body}</div>
    </div>
  `).join('');
}

const subjectColors = { Mathematics: 's-math', 'Further Mathematics': 's-math', 'Further Maths': 's-math', 'English Language': 's-english', 'Literature in English': 's-english', Physics: 's-science', Chemistry: 's-science', Biology: 's-science', 'Basic Science': 's-science', 'Social Studies': 's-social', 'Agric Science': 's-agric', 'Agricultural Science': 's-agric', ICT: 's-ict', 'Computer Studies': 's-ict', 'Data Processing': 's-ict', 'Bible Knowledge': 's-bible', 'CRS': 's-bible', 'Physical Education': 's-pe', Music: 's-pe', Economics: 's-social', Geography: 's-social', History: 's-social', Government: 's-social', Commerce: 's-social', 'Financial Accounting': 's-social', 'Civic Education': 's-social', French: 's-english', 'Home Economics': 's-agric', 'Technical Drawing': 's-ict', 'Garment Making': 's-agric', 'Bleaching & Dyeing': 's-agric', Photography: 's-ict' };
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

function renderTimetable(cls) {
  const data = TIMETABLES[cls] || TIMETABLES['JSS1A'];
  const table = document.getElementById('timetableTable');
  const periods = ['Period 1', 'Period 2', 'Period 3', 'Period 4'];
  let html = '<thead><tr><th>Day</th>' + periods.map((p,i) => `<th>${p}<br><small style="opacity:0.7">${data[0][i*2]}</small></th>`).join('') + '</tr></thead><tbody>';
  data.forEach((row, i) => {
    html += `<tr><td><strong>${days[i]}</strong></td>`;
    for (let j = 0; j < 4; j++) {
      const subj = row[j*2+1] || '—';
      const color = subjectColors[subj] || '';
      html += `<td><span class="subject-tag ${color}">${subj}</span></td>`;
    }
    html += '</tr>';
  });
  html += '</tbody>';
  table.innerHTML = html;
}

function switchClass(btn, cls) {
  document.querySelectorAll('#page-timetable .btn').forEach(b => { b.className = 'btn btn-outline'; });
  btn.className = 'btn btn-primary';
  renderTimetable(cls);
}

function renderAssignments(filter) {
  const el = document.getElementById('assignmentList');
  const list = filter === 'done' ? assignments.filter(a => a.done) : filter === 'pending' ? assignments.filter(a => !a.done) : assignments;
  el.innerHTML = list.map(a => `
    <div class="assignment">
      <div class="assign-check ${a.done ? 'done' : ''}" onclick="toggleAssign(${a.id})">${a.done ? '✓' : ''}</div>
      <div class="assign-info">
        <div class="assign-title ${a.done ? 'done' : ''}">${a.title}</div>
        <div class="assign-meta">${a.subject}</div>
      </div>
      <span class="assign-due ${a.urgent ? 'due-soon' : 'due-ok'}">Due ${a.due}</span>
    </div>
  `).join('');
}

function toggleAssign(id) {
  const a = assignments.find(a => a.id === id);
  if (a) { a.done = !a.done; renderAssignments('all'); }
}

function filterAssign(f) { renderAssignments(f); }

let currentNotesFilter = 'all';
function filterNotes(dept, btn) {
  currentNotesFilter = dept;
  document.querySelectorAll('#page-notes .btn').forEach(b => b.className = 'btn btn-outline');
  if (btn) btn.className = 'btn btn-primary';
  renderNotes();
}

function renderNotes() {
  const el = document.getElementById('notesList');
  const filtered = (typeof currentNotesFilter === 'undefined' || currentNotesFilter === 'all') ? NOTES : NOTES.filter(n => n.dept === currentNotesFilter);
  const deptColors = { Core: '#dbeafe:#1e40af', Science: '#d1fae5:#065f46', Art: '#fdf4ff:#7e22ce', Commercial: '#fef3c7:#92400e' };
  el.innerHTML = filtered.map(n => {
    const [bg, col] = (deptColors[n.dept] || '#f0f4ff:#3730a3').split(':');
    const noteData = uploadedNotes[n.title] || null;
    return `<div class="note-card">
      <span class="note-icon">${n.icon}</span>
      <div class="note-title">${n.title}</div>
      <div class="note-class">${n.topics.slice(0,2).join(' · ')}</div>
      <div style="margin-top:6px;display:flex;gap:4px;flex-wrap:wrap">
        <span style="background:${bg};color:${col};font-size:10px;font-weight:700;padding:2px 8px;border-radius:20px;font-family:'DM Mono',monospace">${n.dept}</span>
        <span style="background:#f0f4ff;color:#3730a3;font-size:10px;font-weight:700;padding:2px 8px;border-radius:20px;font-family:'DM Mono',monospace">${n.level}</span>
      </div>
      <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap">
        ${noteData ? `<a href="${noteData.url}" target="_blank" style="background:var(--primary);color:white;font-size:11px;font-weight:700;padding:5px 12px;border-radius:8px;text-decoration:none;font-family:'DM Sans',sans-serif">📄 View Notes</a>` : `<span style="font-size:11px;color:var(--text-faint);font-style:italic">No notes yet</span>`}
        ${isTeacher || isAdmin ? `<button onclick="openUploadModal('${n.title}')" style="background:#f0f4ff;color:#3730a3;font-size:11px;font-weight:700;padding:5px 12px;border-radius:8px;border:none;cursor:pointer;font-family:'DM Sans',sans-serif">📎 ${noteData ? 'Update' : 'Upload'}</button>` : ''}
      </div>
    </div>`;
  }).join('');
}

function renderLeaderboard() {
  const el = document.getElementById('leaderboardList');
  const ranks = ['🥇', '🥈', '🥉'];
  const rankClasses = ['gold', 'silver', 'bronze'];
  el.innerHTML = LEADERBOARD.map((s, i) => `
    <div class="leaderboard-item">
      <div class="lb-rank ${rankClasses[i] || ''}">${ranks[i] || (i+1)}</div>
      <div class="lb-avatar">${s.initials}</div>
      <div class="lb-info">
        <div class="lb-name">${s.name}</div>
        <div class="lb-class">${s.class}</div>
        <div class="lb-bar"><div class="lb-bar-fill" style="width:${s.score}%"></div></div>
      </div>
      <div class="lb-score">${s.score}%</div>
    </div>
  `).join('');
}

function renderDevotions() {
  const el = document.getElementById('devotionList');
  el.innerHTML = DEVOTIONS.map(d => `
    <div class="announcement" style="cursor:pointer;margin-bottom:8px">
      <div class="ann-title">${d.day} <span class="ann-badge ann-info">${d.theme.toUpperCase()}</span></div>
      <div class="devotion-verse" style="font-size:15px;margin:8px 0">${d.verse}</div>
      <div class="ann-date">${d.ref}</div>
    </div>
  `).join('');
  document.getElementById('worshipList').innerHTML = WORSHIP.map(w => `
    <div style="padding:12px 0;border-bottom:1px solid var(--border);font-size:14px;color:var(--text-dim)">🎵 ${w}</div>
  `).join('');
}

function renderForum() {
  const el = document.getElementById('forumPosts');
  el.innerHTML = forumPosts.map((p, i) => `
    <div class="forum-post">
      <div class="forum-header">
        <div class="forum-avatar">${p.initials}</div>
        <div class="forum-meta"><div class="forum-author">${p.author}</div><div class="forum-time">${p.time}</div></div>
      </div>
      <div class="forum-body">${p.body}</div>
      <div class="forum-actions">
        <button class="forum-action" onclick="likePost(${i})">❤️ ${p.likes}</button>
        <button class="forum-action">💬 Reply</button>
      </div>
    </div>
  `).join('');
}

function likePost(i) { forumPosts[i].likes++; renderForum(); }

function postForum() {
  const input = document.getElementById('forumInput');
  const text = input.value.trim();
  if (!text) return;
  forumPosts.unshift({ author: currentStudent?.name || "Student", initials: (currentStudent?.name || "ST").slice(0,2).toUpperCase(), time: "Just now", body: text, likes: 0 });
  input.value = '';
  renderForum();
  showToast("Posted successfully!");
}

// ========== AI CHAT ==========
function handleChatKey(e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChat(); } }

function sendSug(btn) {
  document.getElementById('chatSuggestions').style.display = 'none';
  document.getElementById('chatInput').value = btn.textContent.replace(/^[^\s]+\s/, '');
  sendChat();
}

async function sendChat() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text || chatLoading) return;
  input.value = '';
  chatLoading = true;
  document.getElementById('chatSendBtn').disabled = true;
  const msgs = document.getElementById('chatMessages');

  chatMessages.push({ role: "user", content: text });
  msgs.innerHTML += `<div class="chat-bubble user"><div class="chat-avatar user">👤</div><div class="chat-text user">${text}</div></div>`;

  const typingId = 'typing-' + Date.now();
  msgs.innerHTML += `<div class="chat-bubble" id="${typingId}"><div class="chat-avatar ai">✝</div><div class="chat-text ai" style="padding:0"><div class="typing-dots"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div></div></div>`;
  msgs.scrollTop = msgs.scrollHeight;

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + API_KEY
      },
      body: JSON.stringify({ model: "llama-3.3-70b-versatile", max_tokens: 1000, messages: [{ role: "system", content: SYSTEM_PROMPT }, ...chatMessages] })
    });
    const data = await res.json();
    const reply = data.error ? "Sorry, I couldn't respond right now. Please try again! 🙏" : (data.choices?.[0]?.message?.content || "No response received.");
    chatMessages.push({ role: "assistant", content: reply });
    document.getElementById(typingId).outerHTML = `<div class="chat-bubble"><div class="chat-avatar ai">✝</div><div class="chat-text ai">${reply.replace(/\n/g, '<br>')}</div></div>`;
  } catch {
    document.getElementById(typingId).outerHTML = `<div class="chat-bubble"><div class="chat-avatar ai">✝</div><div class="chat-text ai">Sorry, I'm having trouble connecting. Please check your internet! 🙏</div></div>`;
  }

  chatLoading = false;
  document.getElementById('chatSendBtn').disabled = false;
  msgs.scrollTop = msgs.scrollHeight;
}

// ========== NOTES UPLOAD ==========
let uploadedNotes = JSON.parse(localStorage.getItem('yhs_notes') || '{}');
let isTeacher = false;
let isAdmin = false;


function openUploadModal(subject) {
  document.getElementById('uploadModal').style.display = 'flex';
  document.getElementById('modalSubject').value = subject;
  document.getElementById('modalNoteTitle').value = uploadedNotes[subject]?.title || '';
  document.getElementById('modalUrl').value = uploadedNotes[subject]?.url || '';
  document.getElementById('modalTitle').textContent = 'Upload Notes — ' + subject;
}

function closeModal() {
  document.getElementById('uploadModal').style.display = 'none';
}

function saveNote() {
  const subject = document.getElementById('modalSubject').value;
  const title = document.getElementById('modalNoteTitle').value.trim();
  const url = document.getElementById('modalUrl').value.trim();
  if (!url) { showToast('Please paste a document link!'); return; }
  uploadedNotes[subject] = { title: title || subject + ' Notes', url, uploadedBy: currentStudent?.name || 'Teacher', date: new Date().toLocaleDateString() };
  localStorage.setItem('yhs_notes', JSON.stringify(uploadedNotes));
  closeModal();
  filterNotes('all', document.querySelector('#page-notes .btn-primary') || document.querySelector('#page-notes .btn'));
  showToast('Notes uploaded successfully! ✅');
}

// Close modal when clicking outside
window.addEventListener('load', () => {
  const m = document.getElementById('uploadModal');
  if (m) m.addEventListener('click', e => { if (e.target === m) closeModal(); });
});

// ========== TOAST ==========
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.display = 'block';
  setTimeout(() => { t.style.display = 'none'; }, 3000);
}
</script>

<!-- UPLOAD MODAL -->
<div id="uploadModal" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:200;display:none;align-items:center;justify-content:center">
  <div style="background:white;border-radius:20px;padding:32px;width:100%;max-width:480px;margin:16px;box-shadow:0 20px 60px rgba(0,0,0,0.2)">
    <h3 style="font-family:'Playfair Display',serif;font-size:20px;margin-bottom:4px" id="modalTitle">Upload Notes</h3>
    <p style="font-size:13px;color:var(--text-faint);margin-bottom:20px">Paste a Google Drive, Dropbox or any public link to the PDF or Word document</p>
    
    <label style="font-size:11px;font-weight:700;color:var(--text-faint);letter-spacing:0.08em;display:block;margin-bottom:6px">SUBJECT</label>
    <input id="modalSubject" readonly style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:10px;font-family:'DM Sans',sans-serif;font-size:14px;background:#f8f9ff;margin-bottom:14px;color:var(--text)" />
    
    <label style="font-size:11px;font-weight:700;color:var(--text-faint);letter-spacing:0.08em;display:block;margin-bottom:6px">DOCUMENT TITLE</label>
    <input id="modalNoteTitle" placeholder="e.g. Chapter 3 - Quadratic Equations" style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:10px;font-family:'DM Sans',sans-serif;font-size:14px;margin-bottom:14px;outline:none;color:var(--text)" />
    
    <label style="font-size:11px;font-weight:700;color:var(--text-faint);letter-spacing:0.08em;display:block;margin-bottom:6px">GOOGLE DRIVE / DOCUMENT LINK</label>
    <input id="modalUrl" placeholder="https://drive.google.com/file/d/..." style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:10px;font-family:'DM Sans',sans-serif;font-size:14px;margin-bottom:6px;outline:none;color:var(--text)" />
    <p style="font-size:11px;color:var(--text-faint);margin-bottom:20px">💡 Tip: In Google Drive, right-click the file → Share → Copy link → Paste here</p>
    
    <div style="display:flex;gap:10px">
      <button onclick="saveNote()" style="flex:1;padding:13px;background:var(--primary);color:white;border:none;border-radius:12px;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:700;cursor:pointer">Save Notes →</button>
      <button onclick="closeModal()" style="padding:13px 20px;background:#f0f4ff;color:var(--text);border:none;border-radius:12px;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:600;cursor:pointer">Cancel</button>
    </div>
  </div>
</div>

</body>
</html>
