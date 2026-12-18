/* ============================================================================
   ai-chat-addon.js — Exact ai-chat.html Design + Gemini / Groq / OpenRouter AI
   ============================================================================ */
(function () {
  if (window.__aiAddonLoaded) return;
  window.__aiAddonLoaded = true;

  const css = `
  .ops-ai-scope{--ai-bg:#fff;--ai-side:#f0f4f9;--ai-card:#f0f4f9;--ai-hover:#e3e9f2;--ai-ink:#1f1f1f;--ai-mut:#5f6368;--ai-line:#dfe3ea;--ai-blue:#1a73e8;--ai-user:#dde7fb;--ai-code:#f4f6fa;font-family:"Hind Siliguri",sans-serif;background:var(--ai-bg);color:var(--ai-ink);display:flex;height:calc(100vh - 64px);min-height:540px;overflow:hidden;position:relative;border-top:1px solid var(--border)}
  body.dark-mode .ops-ai-scope{--ai-bg:#131314;--ai-side:#1e1f20;--ai-card:#1e1f20;--ai-hover:#2d2f31;--ai-ink:#e3e3e3;--ai-mut:#9aa0a6;--ai-line:#333638;--ai-blue:#8ab4f8;--ai-user:#28344d;--ai-code:#0f1011}
  .ops-ai-scope button{font-family:inherit;color:inherit;cursor:pointer;border:0;background:none;padding:0;border-radius:0;font-weight:500}
  .ops-ai-scope button:hover{transform:none;filter:none}
  .ops-ai-scope .ai-side{width:280px;background:var(--ai-side);padding:14px;display:flex;flex-direction:column;gap:10px;transition:.25s;flex-shrink:0;border-right:1px solid var(--ai-line)}
  .ops-ai-scope .ai-brand{font:700 20px "Plus Jakarta Sans","Hind Siliguri",sans-serif;padding:6px 8px;background:linear-gradient(90deg,#4285f4,#a35cf0,#e8556d);-webkit-background-clip:text;background-clip:text;color:transparent;width:fit-content}
  .ops-ai-scope .ai-new{display:flex;align-items:center;gap:10px;padding:11px 16px;border-radius:99px;background:var(--ai-hover);font-weight:600;color:var(--ai-ink);width:100%;justify-content:flex-start}
  .ops-ai-scope .ai-new:hover{filter:brightness(.96)}
  .ops-ai-scope .ai-hist{flex:1;overflow:auto;display:flex;flex-direction:column;gap:2px}
  .ops-ai-scope .ai-hist h4{font:500 13px "Hind Siliguri",sans-serif;color:var(--ai-mut);padding:10px 10px 4px;margin:0}
  .ops-ai-scope .ai-hist button{text-align:left;padding:9px 12px;border-radius:99px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:14.5px;width:100%;justify-content:flex-start;color:var(--ai-ink)}
  .ops-ai-scope .ai-hist button:hover,.ops-ai-scope .ai-hist button.on{background:var(--ai-hover)}
  .ops-ai-scope .ai-set{display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:99px;width:100%;justify-content:flex-start;color:var(--ai-ink);font-size:14px}
  .ops-ai-scope .ai-set:hover{background:var(--ai-hover)}
  .ops-ai-scope .ai-main{flex:1;display:flex;flex-direction:column;min-width:0;height:100%;background:var(--ai-bg)}
  .ops-ai-scope .ai-top{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 18px;color:var(--ai-mut);border-bottom:1px solid var(--ai-line)}
  .ops-ai-scope .ai-top-l{display:flex;align-items:center;gap:10px;min-width:0}
  .ops-ai-scope .ai-menu{display:none;font-size:22px;padding:4px 10px;border-radius:50%;color:var(--ai-ink)}
  .ops-ai-scope #aiFeed{flex:1;overflow:auto;padding:12px 18px 20px}
  .ops-ai-scope .ai-w{max-width:760px;margin:0 auto}
  .ops-ai-scope .ai-hello{padding-top:6vh}
  .ops-ai-scope .ai-hello h1{font:600 clamp(30px,5vw,50px)/1.2 "Plus Jakarta Sans","Hind Siliguri",sans-serif;background:linear-gradient(90deg,#4285f4,#9b72cb 55%,#d96570);-webkit-background-clip:text;background-clip:text;color:transparent;padding-bottom:6px;margin:0}
  .ops-ai-scope .ai-hello h2{font:500 clamp(24px,4vw,40px)/1.25 "Hind Siliguri",sans-serif;color:var(--ai-mut);margin:0 0 28px}
  .ops-ai-scope .ai-sug{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
  .ops-ai-scope .ai-sug button{background:var(--ai-card);border-radius:16px;padding:16px;text-align:left;min-height:125px;font-size:14.5px;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;transition:.2s;color:var(--ai-ink);border:1px solid var(--ai-line)}
  .ops-ai-scope .ai-sug button:hover{background:var(--ai-hover)}
  .ops-ai-scope .ai-sug span{font-size:22px}
  .ops-ai-scope .ai-m{display:flex;gap:14px;margin:18px 0;align-items:flex-start}
  .ops-ai-scope .ai-m .av{width:32px;height:32px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;font-size:15px}
  .ops-ai-scope .ai-m.u{justify-content:flex-end}
  .ops-ai-scope .ai-msg-col{max-width:85%;min-width:0}
  .ops-ai-scope .ai-m.a .ai-msg-col{flex:1;max-width:calc(100% - 46px)}
  .ops-ai-scope .ai-m.u .b{background:var(--ai-user);padding:10px 18px;border-radius:22px 22px 6px 22px;color:var(--ai-ink);display:inline-block;word-break:break-word}
  .ops-ai-scope .ai-m.a .av{background:linear-gradient(135deg,#4285f4,#a35cf0,#e8556d);color:#fff}
  .ops-ai-scope .ai-m .b{line-height:1.75;overflow-wrap:anywhere;font-size:15.5px;color:var(--ai-ink)}
  .ops-ai-scope .ai-m .b pre{background:var(--ai-code);border-radius:12px;padding:14px;overflow:auto;margin:10px 0;font:13.5px/1.6 ui-monospace,Menlo,monospace;border:1px solid var(--ai-line)}
  .ops-ai-scope .ai-m .b code{background:var(--ai-code);padding:1px 6px;border-radius:6px;font-family:ui-monospace,Menlo,monospace;font-size:.92em}
  .ops-ai-scope .ai-m .b pre code{padding:0;background:none}
  .ops-ai-scope .ai-dots span{display:inline-block;width:8px;height:8px;margin-right:5px;border-radius:50%;background:var(--ai-mut);animation:aiD 1s infinite}
  .ops-ai-scope .ai-dots span:nth-child(2){animation-delay:.15s}.ops-ai-scope .ai-dots span:nth-child(3){animation-delay:.3s}
  @keyframes aiD{50%{opacity:.25;transform:translateY(-3px)}}
  .ops-ai-scope .ai-err{color:#ef4444}
  .ops-ai-scope .ai-bar{padding:8px 18px 14px;background:var(--ai-bg)}
  .ops-ai-scope .ai-box{max-width:760px;margin:0 auto;background:var(--ai-card);border:1px solid var(--ai-line);border-radius:28px;padding:8px 10px 8px 18px;display:flex;align-items:flex-end;gap:8px}
  .ops-ai-scope .ai-box textarea{flex:1;border:0;background:none;color:var(--ai-ink);font:16px/1.5 "Hind Siliguri",sans-serif;resize:none;outline:0;max-height:160px;padding:8px 0;margin:0;min-height:auto;box-shadow:none}
  .ops-ai-scope .ai-send{width:42px;height:42px;border-radius:50%;background:var(--ai-blue);color:#fff;display:grid;place-items:center;font-size:18px;flex-shrink:0}
  .ops-ai-scope .ai-send:disabled{opacity:.4;cursor:default}
  .ops-ai-scope .ai-note{text-align:center;font-size:12px;color:var(--ai-mut);margin:6px 0 0}
  .ops-ai-scope .ai-copy-btn{margin-top:6px;font-size:11.5px;padding:4px 10px;border-radius:99px;background:var(--ai-card);border:1px solid var(--ai-line);color:var(--ai-mut)}
  @media(max-width:820px){
    .ops-ai-scope .ai-side{position:absolute;inset:0 auto 0 0;z-index:30;transform:translateX(-100%)}.ops-ai-scope .ai-side.open{transform:none;box-shadow:8px 0 30px rgba(0,0,0,.3)}
    .ops-ai-scope .ai-menu{display:block}.ops-ai-scope .ai-sug{grid-template-columns:1fr 1fr}.ops-ai-scope .ai-sug button{min-height:95px}
  }`;
  const st = document.createElement('style');
  st.id = 'aiAddonCss';
  st.textContent = css;
  document.head.appendChild(st);

  const custPanel = document.getElementById('customerPanel');
  if (custPanel && !document.getElementById('view-aichat')) {
    const sec = document.createElement('section');
    sec.id = 'view-aichat';
    sec.className = 'hidden';
    sec.innerHTML = `<div id="aiScopeRender" class="ops-ai-scope">
      <aside class="ai-side" id="aiSide">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div class="ai-brand">আমার এআই</div>
          <button type="button" class="ai-menu" onclick="document.getElementById('aiSide').classList.remove('open')">✕</button>
        </div>
        <button type="button" class="ai-new" id="aiNewBtn">＋ নতুন চ্যাট</button>
        <div class="ai-hist" id="aiHist"></div>
        <button type="button" class="ai-set" id="aiOpenSet">⚙ সেটিংস ও API কী</button>
        <button type="button" class="ai-set" onclick="navTo('portal')">🏪 পোর্টালে ফিরুন</button>
      </aside>
      <div class="ai-main">
        <div class="ai-top">
          <div class="ai-top-l">
            <button type="button" class="ai-menu" id="aiMenuBtn" aria-label="মেনু">☰</button>
            <span id="aiTtl" style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">নতুন চ্যাট</span>
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <span id="aiKeyBadge" style="font-size:11.5px;padding:3px 10px;border-radius:99px;background:var(--ai-card);border:1px solid var(--ai-line)"></span>
            <button type="button" class="ai-set" style="width:auto;padding:5px 12px;background:var(--ai-card);border:1px solid var(--ai-line)" onclick="navTo('pdfstudio')">📄 PDF টুলস</button>
          </div>
        </div>
        <div id="aiFeed"><div class="ai-w" id="aiMsgs"></div></div>
        <div class="ai-bar">
          <div class="ai-box">
            <textarea id="aiIn" rows="1" placeholder="এখানে আপনার প্রশ্ন লিখুন…"></textarea>
            <button type="button" class="ai-send" id="aiSend" aria-label="পাঠান">➤</button>
          </div>
          <p class="ai-note">এআই ভুল করতে পারে। গুরুত্বপূর্ণ তথ্য যাচাই করে নিন।</p>
        </div>
      </div>
    </div>`;
    custPanel.appendChild(sec);
  }

  if (!document.getElementById('aiCfgModal')) {
    const m = document.createElement('div');
    m.id = 'aiCfgModal';
    m.className = 'modal-bg hidden';
    m.onclick = function (e) { if (e.target === m) m.classList.add('hidden'); };
    m.innerHTML = `<div class="modal-box">
      <div class="app-top" style="margin-bottom:10px"><h3 style="margin:0">🤖 এআই সংযোগ (Groq / OpenRouter / Gemini)</h3><button type="button" class="icon-btn" style="width:34px;height:34px" onclick="document.getElementById('aiCfgModal').classList.add('hidden')">✕</button></div>
      <p class="muted" id="aiCfgHint">Groq (gsk_...), OpenRouter (sk-or-...) অথবা Gemini (AIza...) ফ্রি API কী দিন।</p>
      <label for="aiCfgKey">API কী</label><input id="aiCfgKey" type="password" placeholder="gsk_... / sk-or-... / AIza..." autocomplete="off">
      <label for="aiCfgModel">মডেল (খালি রাখলে অটো ফ্রি মডেল নেবে)</label><input id="aiCfgModel" placeholder="openai/gpt-oss-120b বা openrouter/free">
      <div style="display:flex;gap:10px;justify-content:flex-end">
        <button type="button" class="light" onclick="document.getElementById('aiCfgModal').classList.add('hidden')">বাতিল</button>
        <button type="button" id="aiCfgSave">সেভ করুন</button>
      </div>
    </div>`;
    document.body.appendChild(m);
  }

  const authPortalBtn = document.getElementById('authPortalBtnTxt')?.closest('div');
  if (authPortalBtn && !document.getElementById('authAiPdfBar')) {
    const bar = document.createElement('div');
    bar.id = 'authAiPdfBar';
    bar.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px';
    bar.innerHTML = `
      <button type="button" style="background:#e5322d;padding:10px 12px;font-size:13px" onclick="openPublicPortal('pdfstudio')">📄 iLovePDF টুলস</button>
      <button type="button" style="background:linear-gradient(135deg,#4285f4,#9b72cb);padding:10px 12px;font-size:13px" onclick="openPublicPortal('aichat')">🤖 আমার এআই চ্যাট</button>`;
    authPortalBtn.insertAdjacentElement('afterend', bar);
  }

  const drawerFirstGroup = document.querySelector('#drawer > div:nth-child(2)');
  if (drawerFirstGroup && !document.getElementById('drwPdfBtn')) {
    const d1 = document.createElement('button');
    d1.id = 'drwPdfBtn'; d1.className = 'drawer-link'; d1.innerHTML = '📄 iLovePDF টুলস';
    d1.onclick = function () { navTo('pdfstudio'); toggleDrawer(false); };
    const d2 = document.createElement('button');
    d2.id = 'drwAiBtn'; d2.className = 'drawer-link'; d2.innerHTML = '🤖 আমার এআই চ্যাট';
    d2.onclick = function () { navTo('aichat'); toggleDrawer(false); };
    drawerFirstGroup.insertBefore(d2, drawerFirstGroup.children[3] || null);
    drawerFirstGroup.insertBefore(d1, d2);
  }

  const profMenu = document.getElementById('profileMenu');
  if (profMenu && !document.getElementById('pmPdfBtn')) {
    const p1 = document.createElement('button'); p1.id = 'pmPdfBtn'; p1.className = 'menu-item'; p1.innerHTML = '📄 iLovePDF টুলস';
    p1.onclick = function () { navTo('pdfstudio'); toggleProfileMenu(false); };
    const p2 = document.createElement('button'); p2.id = 'pmAiBtn'; p2.className = 'menu-item'; p2.innerHTML = '🤖 আমার এআই চ্যাট';
    p2.onclick = function () { navTo('aichat'); toggleProfileMenu(false); };
    profMenu.insertBefore(p2, profMenu.children[4] || null);
    profMenu.insertBefore(p1, p2);
  }

  const dashBtns = document.querySelector('#view-dash .user-info-card > div:last-child');
  if (dashBtns && !document.getElementById('dashPdfBtn')) {
    const b1 = document.createElement('button'); b1.id = 'dashPdfBtn'; b1.type = 'button';
    b1.className = 'btn-sm'; b1.style.cssText = 'border-radius:999px;padding:9px 14px;background:#e5322d';
    b1.innerHTML = '📄 PDF টুলস'; b1.onclick = function () { navTo('pdfstudio'); };
    const b2 = document.createElement('button'); b2.id = 'dashAiBtn'; b2.type = 'button';
    b2.className = 'btn-sm'; b2.style.cssText = 'border-radius:999px;padding:9px 14px;background:linear-gradient(135deg,#4285f4,#9b72cb)';
    b2.innerHTML = '🤖 আমার এআই'; b2.onclick = function () { navTo('aichat'); };
    dashBtns.appendChild(b1); dashBtns.appendChild(b2);
  }

  // Shared Multi-Provider AI Engine (Auto-detects Groq gsk_, OpenRouter sk-or-, or Gemini AIza)
  let aiChats = [], aiCur = null, aiBusy = false, aiCfg = { key: '', model: '' };
  function loadAiLocal() {
    try {
      aiChats = JSON.parse(localStorage.getItem('chats') || '[]');
      aiCfg = Object.assign(aiCfg, JSON.parse(localStorage.getItem('cfg') || '{}'));
    } catch (e) {}
  }
  function saveAiLocal() {
    try {
      localStorage.setItem('chats', JSON.stringify(aiChats.slice(0, 40)));
      localStorage.setItem('cfg', JSON.stringify(aiCfg));
    } catch (e) {}
  }
  function getEffectiveAiConfig() {
    const admAi = (typeof siteSettings !== 'undefined' && siteSettings.cms_config?.ai_cfg) ? siteSettings.cms_config.ai_cfg : {};
    const key = (aiCfg.key || '').trim() || (admAi.api_key || '').trim();
    let model = (aiCfg.model || '').trim() || (admAi.model || '').trim();
    let provider = 'gemini';
    if (key.startsWith('gsk_')) {
      provider = 'groq';
      if (!model || model.includes('gemini') || model.includes('openrouter') || model.includes(':free')) model = 'openai/gpt-oss-120b';
    } else if (key.startsWith('sk-or-')) {
      provider = 'openrouter';
      if (!model || model.includes('gemini') || model === 'openai/gpt-oss-120b') model = 'openrouter/free';
    } else {
      if (!model) model = 'gemini-3.8-flash';
    }
    return {
      key, model, provider,
      hasAdminKey: !!(admAi.api_key || '').trim(),
      sysPrompt: (admAi.system_prompt || '').trim() || 'তুমি একজন সহায়ক এআই সহকারী। ব্যবহারকারী যে ভাষায় লেখে সেই ভাষায় স্পষ্ট ও সংক্ষেপে উত্তর দাও।'
    };
  }
  function updateAiKeyBadge() {
    const el = document.getElementById('aiKeyBadge');
    if (!el) return;
    const ef = getEffectiveAiConfig();
    if (ef.key) {
      const pName = ef.provider === 'groq' ? 'Groq' : (ef.provider === 'openrouter' ? 'OpenRouter' : 'Gemini');
      el.textContent = (ef.hasAdminKey && !aiCfg.key ? `✓ ${pName} API সক্রিয়` : `✓ ${pName} সক্রিয়`);
      el.style.color = '#10b981';
    } else {
      el.textContent = '⚠ API কী দিন';
      el.style.color = '#f59e0b';
    }
  }

  window.askGeminiAI = async function (promptOrContents, opts = {}) {
    const ef = getEffectiveAiConfig();
    if (!ef.key) {
      openAiSettingsDialog();
      throw new Error('API কী সেট করা নেই। সেটিংস থেকে ফ্রি Groq (gsk_...) বা OpenRouter (sk-or-...) API কী দিন।');
    }
    const sys = opts.systemInstruction || ef.sysPrompt;
    const contents = Array.isArray(promptOrContents)
      ? promptOrContents
      : [{ role: 'user', parts: opts.parts || [{ text: String(promptOrContents) }] }];

    // 1) GROQ or OPENROUTER (OpenAI-compatible endpoint)
    if (ef.provider === 'groq' || ef.provider === 'openrouter') {
      const endpoint = ef.provider === 'groq'
        ? 'https://api.groq.com/openai/v1/chat/completions'
        : 'https://openrouter.ai/api/v1/chat/completions';
      const messages = [{ role: 'system', content: sys }];
      for (const item of contents) {
        const role = item.role === 'model' ? 'assistant' : 'user';
        const parts = item.parts || [];
        const hasImg = parts.some(p => p.inlineData);
        if (hasImg) {
          if (ef.provider === 'groq') {
            throw new Error('স্ক্যান করা ছবি/OCR পড়ার জন্য OpenRouter ফ্রি API Key (sk-or-...) ব্যবহার করুন, অথবা টেক্সট PDF আপলোড করুন।');
          }
          messages.push({
            role,
            content: parts.map(p => p.inlineData
              ? { type: 'image_url', image_url: { url: `data:${p.inlineData.mimeType};base64,${p.inlineData.data}` } }
              : { type: 'text', text: p.text || '' })
          });
        } else {
          messages.push({ role, content: parts.map(p => p.text || '').join('\n') });
        }
      }
      const headers = { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + ef.key };
      if (ef.provider === 'openrouter') {
        headers['HTTP-Referer'] = location.origin || 'https://onlineservice12.github.io';
        headers['X-Title'] = 'Online Photo Studio Shop';
      }
      const res = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify({ model: opts.model || ef.model, messages })
      });
      const j = await res.json();
      if (!res.ok) throw new Error((j.error && j.error.message) || 'AI অনুরোধ ব্যর্থ হয়েছে');
      return j.choices?.[0]?.message?.content || 'কোনো উত্তর পাওয়া যায়নি।';
    }

    // 2) GOOGLE GEMINI
    const model = opts.model || ef.model || 'gemini-3.8-flash';
    const res = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent?key=' + encodeURIComponent(ef.key),
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents }) }
    );
    const j = await res.json();
    if (!res.ok) throw new Error((j.error && j.error.message) || 'AI অনুরোধ ব্যর্থ হয়েছে');
    const p = j.candidates?.[0]?.content?.parts;
    return p ? p.map(x => x.text || '').join('') : 'কোনো উত্তর পাওয়া যায়নি।';
  };

  function openAiSettingsDialog() {
    const ef = getEffectiveAiConfig();
    document.getElementById('aiCfgKey').value = aiCfg.key || '';
    document.getElementById('aiCfgModel').value = aiCfg.model || '';
    document.getElementById('aiCfgHint').textContent = ef.hasAdminKey
      ? 'সাইটের ডিফল্ট API কী সক্রিয় আছে। চাইলে নিজস্ব Groq (gsk_...), OpenRouter (sk-or-...) বা Gemini (AIza...) কী বসাতে পারেন।'
      : 'console.groq.com (gsk_...) বা openrouter.ai (sk-or-...) থেকে ১০০% ফ্রি API কী নিয়ে বসান (কোনো কার্ড লাগবে না)।';
    document.getElementById('aiCfgModal').classList.remove('hidden');
  }

  const $id = id => document.getElementById(id);
  function aiEsc(s) { return String(s || '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); }
  function aiFmt(t) {
    const parts = String(t || '').split('```'); let o = '';
    parts.forEach((p, i) => {
      if (i % 2) o += '<pre><code>' + aiEsc(p.replace(/^[^\n]*\n/, '')) + '</code></pre>';
      else o += aiEsc(p).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
    });
    return o;
  }
  function renderAiHist() {
    const h = $id('aiHist'); if (!h) return;
    h.innerHTML = '<h4>সাম্প্রতিক</h4>';
    aiChats.forEach(c => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = c.title;
      if (c === aiCur) b.className = 'on';
      b.onclick = function () { aiCur = c; $id('aiTtl').textContent = c.title; renderAiMsgs(); renderAiHist(); $id('aiSide').classList.remove('open'); };
      h.appendChild(b);
    });
  }
  function aiWelcomeHtml() {
    const S = [['✍️', 'একটি দরখাস্ত লিখে দাও'], ['💡', 'ছোট ব্যবসার জন্য ৫টি আইডিয়া দাও'], ['🧑‍💻', 'জাভাস্ক্রিপ্টে একটি কাউন্টার বানাও'], ['🌐', 'এই লেখাটি ইংরেজিতে অনুবাদ করো']];
    let h = '<div class="ai-hello"><h1>হ্যালো!</h1><h2>আজ কীভাবে সাহায্য করতে পারি?</h2><div class="ai-sug">';
    S.forEach(s => { h += '<button type="button" data-q="' + aiEsc(s[1]) + '"><div>' + aiEsc(s[1]) + '</div><span>' + s[0] + '</span></button>'; });
    return h + '</div></div>';
  }
  function addAiBubble(r, t, extra) {
    const d = document.createElement('div');
    d.className = 'ai-m ' + (r === 'user' ? 'u' : 'a');
    d.innerHTML = (r === 'user' ? '' : '<div class="av">✦</div>') +
      '<div class="ai-msg-col"><div class="b' + (extra ? ' ' + extra : '') + '">' +
      (extra === 'ai-dots' ? '<span class="ai-dots"><span></span><span></span><span></span></span>' : aiFmt(t)) +
      '</div>' + (r !== 'user' && !extra && t ? `<br><button type="button" class="ai-copy-btn">📋 কপি করুন</button>` : '') + '</div>';
    if (r !== 'user' && !extra && t) {
      d.querySelector('.ai-copy-btn').onclick = function () {
        navigator.clipboard?.writeText(t);
        this.textContent = '✓ কপি হয়েছে';
        setTimeout(() => this.textContent = '📋 কপি করুন', 1500);
      };
    }
    $id('aiMsgs').appendChild(d);
    return d;
  }
  function renderAiMsgs() {
    const m = $id('aiMsgs'); if (!m) return;
    if (!aiCur || !aiCur.msgs.length) {
      m.innerHTML = aiWelcomeHtml();
      m.querySelectorAll('[data-q]').forEach(b => { b.onclick = function () { $id('aiIn').value = b.dataset.q; aiSendGo(); }; });
      return;
    }
    m.innerHTML = '';
    aiCur.msgs.forEach(x => addAiBubble(x.r, x.t));
    const f = $id('aiFeed'); if (f) f.scrollTop = f.scrollHeight;
  }
  async function aiSendGo() {
    const inp = $id('aiIn'), q = inp.value.trim();
    if (!q || aiBusy) return;
    const ef = getEffectiveAiConfig();
    if (!ef.key) { openAiSettingsDialog(); return; }
    if (!aiCur) { aiCur = { title: q.slice(0, 34), msgs: [] }; aiChats.unshift(aiCur); $id('aiTtl').textContent = aiCur.title; renderAiHist(); }
    aiCur.msgs.push({ r: 'user', t: q });
    inp.value = ''; inp.style.height = 'auto';
    renderAiMsgs();
    const wait = addAiBubble('model', '', 'ai-dots');
    const f = $id('aiFeed'); if (f) f.scrollTop = f.scrollHeight;
    aiBusy = true; $id('aiSend').disabled = true;
    try {
      const contents = aiCur.msgs.map(x => ({ role: x.r, parts: [{ text: x.t }] }));
      const ans = await window.askGeminiAI(contents);
      aiCur.msgs.push({ r: 'model', t: ans });
      wait.remove();
      addAiBubble('model', ans);
      saveAiLocal();
    } catch (e) {
      wait.remove();
      const d = addAiBubble('model', '');
      d.querySelector('.b').innerHTML = '<span class="ai-err">ত্রুটি: ' + aiEsc(String(e.message)) + '<br>API কী ও মডেলের নাম সেটিংসে ঠিক আছে কিনা দেখুন।</span>';
    } finally {
      aiBusy = false; $id('aiSend').disabled = false;
      if (f) f.scrollTop = f.scrollHeight;
    }
  }

  $id('aiSend').onclick = aiSendGo;
  $id('aiIn').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); aiSendGo(); } });
  $id('aiIn').addEventListener('input', function () { this.style.height = 'auto'; this.style.height = Math.min(this.scrollHeight, 160) + 'px'; });
  $id('aiNewBtn').onclick = () => { aiCur = null; $id('aiTtl').textContent = 'নতুন চ্যাট'; renderAiMsgs(); renderAiHist(); $id('aiSide').classList.remove('open'); };
  $id('aiMenuBtn').onclick = () => $id('aiSide').classList.toggle('open');
  $id('aiOpenSet').onclick = openAiSettingsDialog;
  $id('aiCfgSave').onclick = () => {
    aiCfg.key = $id('aiCfgKey').value.trim();
    aiCfg.model = $id('aiCfgModel').value.trim();
    saveAiLocal(); updateAiKeyBadge();
    $id('aiCfgModal').classList.add('hidden');
  };

  loadAiLocal(); renderAiHist(); renderAiMsgs(); updateAiKeyBadge();

  const _origNavTo = window.navTo;
  const _origHandlePortalTarget = window.handlePortalTarget;
  const _origHandleServiceClick = window.handleServiceClick;
  const _origGetPortalCfg = window.getPortalCfg;

  window.getPortalCfg = function () {
    const p = _origGetPortalCfg();
    const cards = [...(p.cards || [])];
    if (!cards.some(c => c.target === 'pdfstudio') && !p._hide_def_pdf) {
      cards.push({ icon: '❤️', tag: 'iLovePDF', tag_style: 'k', title: 'iLovePDF — সব পিডিএফ টুলস', desc: 'Merge, Split, Compress, JPG to PDF, Watermark, AI Summarizer ও Translate PDF।', target: 'pdfstudio' });
    }
    if (!cards.some(c => c.target === 'aichat') && !p._hide_def_ai) {
      cards.push({ icon: '✨', tag: 'AI লাইভ', tag_style: 'g', title: 'আমার এআই সহকারী (AI Chat)', desc: 'Groq / OpenRouter / Gemini AI দিয়ে লেখা, অনুবাদ, কোডিং ও প্রশ্নের উত্তর পান।', target: 'aichat' });
    }
    return { ...p, cards };
  };

  window.navTo = function (view) {
    const vPdf = document.getElementById('view-pdfstudio');
    const vAi = document.getElementById('view-aichat');
    if (view !== 'pdfstudio' && view !== 'aichat') {
      if (vPdf) vPdf.classList.add('hidden');
      if (vAi) vAi.classList.add('hidden');
      _origNavTo(view);
      return;
    }
    if (typeof admin !== 'undefined' && admin && typeof adminPreviewing !== 'undefined' && !adminPreviewing) {
      previewAsAdmin(view);
      return;
    }
    document.getElementById('mainContainer').classList.add('full-bleed');
    document.getElementById('topNoticeWrap').classList.add('hidden');
    document.getElementById('mainSiteFooter').classList.add('hidden');
    ['dash', 'services', 'portal', 'shop', 'tools', 'cvmaker', 'apply', 'recharge', 'history', 'pdfstudio', 'aichat'].forEach(v => {
      const el = document.getElementById('view-' + v);
      if (el) el.classList.toggle('hidden', v !== view);
    });
    if (view === 'aichat') updateAiKeyBadge();
    if (view === 'pdfstudio' && typeof window.renderPdfStudioView === 'function') window.renderPdfStudioView();
    scrollTo(0, 0);
  };

  window.handlePortalTarget = function (target) {
    const t = String(target || '').trim();
    if (t === 'pdfstudio' || t === 'aichat') { window.navTo(t); return; }
    _origHandlePortalTarget(t);
  };

  if (typeof _origHandleServiceClick === 'function') {
    window.handleServiceClick = function (idx) {
      const s = servicesList.filter(x => x.is_active !== false)[idx];
      if (s && (s.action_type === 'pdfstudio' || s.action_type === 'aichat')) { window.navTo(s.action_type); return; }
      _origHandleServiceClick(idx);
    };
  }
})();