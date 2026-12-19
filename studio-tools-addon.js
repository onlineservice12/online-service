/* ============================================================================
 * LIVE STUDIO TOOLS SUITE (Self-Hosted Addon for Online Photo Studio Shop)
 * 100% Client-side, Dynamic Site Branding, Dark-Mode Compatible
 * ============================================================================ */
(function () {
  'use strict';

  const loadedScripts = {};
  function loadExtScript(url) {
    if (loadedScripts[url]) return loadedScripts[url];
    loadedScripts[url] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = url;
      s.onload = resolve;
      s.onerror = () => reject(new Error('Failed to load ' + url));
      document.head.appendChild(s);
    });
    return loadedScripts[url];
  }

  function getBrandName() {
    try {
      if (typeof siteSettings !== 'undefined' && siteSettings.site_name) return siteSettings.site_name;
    } catch (_) {}
    return 'Online Photo Studio Shop';
  }

  function getShopInfo() {
    try {
      if (typeof getShopCfg === 'function') return getShopCfg();
    } catch (_) {}
    return { shop_name: getBrandName(), address: 'বাংলাদেশ', operators: [] };
  }

  function getWaNumber() {
    try {
      return (typeof siteSettings !== 'undefined' && siteSettings.whatsapp) ? siteSettings.whatsapp : '01577250647';
    } catch (_) { return '01577250647'; }
  }

  const style = document.createElement('style');
  style.textContent = `
    .lst-overlay{position:fixed;inset:0;background:rgba(3,7,18,.78);backdrop-filter:blur(6px);z-index:99999;display:none;align-items:center;justify-content:center;padding:12px}
    .lst-overlay.open{display:flex}
    .lst-modal{width:100%;max-width:980px;max-height:92vh;background:var(--card-bg,#fff);color:var(--text,#1e293b);border:1px solid var(--border-strong,rgba(0,0,0,.15));border-top:5px solid var(--primary,#0284c7);border-radius:20px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.45)}
    .lst-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 18px;border-bottom:1px solid var(--border,rgba(0,0,0,.08));background:var(--surface2,#f8fafc)}
    .lst-head h3{margin:0;font-size:17px;font-weight:800;display:flex;align-items:center;gap:8px}
    .lst-brand-pill{font-size:11px;font-weight:800;padding:3px 10px;border-radius:999px;background:rgba(2,132,199,.12);color:var(--primary,#0284c7)}
    .lst-body{padding:18px;overflow-y:auto;flex:1}
    .lst-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
    @media(max-width:760px){.lst-grid{grid-template-columns:1fr}}
    .lst-box{background:var(--surface2,#f8fafc);border:1px solid var(--border,rgba(0,0,0,.08));border-radius:14px;padding:14px}
    .lst-drop{border:2px dashed var(--primary,#0284c7);border-radius:14px;padding:24px 14px;text-align:center;cursor:pointer;background:rgba(2,132,199,.04);font-weight:700}
    .lst-drop:hover{background:rgba(2,132,199,.09)}
    .lst-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
    .lst-tab{background:var(--surface2,#f1f5f9);color:var(--text,#1e293b);border:1px solid var(--border-strong,rgba(0,0,0,.15));padding:8px 14px;border-radius:10px;font-size:13px;font-weight:700;cursor:pointer}
    .lst-tab.active{background:linear-gradient(135deg,var(--primary,#0284c7),var(--secondary,#2563eb));color:#fff;border-color:transparent}
    .lst-preview-stage{background:#334155;border-radius:14px;padding:14px;display:flex;align-items:center;justify-content:center;min-height:240px;overflow:auto}
    .lst-a4{background:#fff;width:100%;max-width:360px;aspect-ratio:1/1.414;padding:10px;display:flex;flex-wrap:wrap;align-content:flex-start;gap:4px;box-shadow:0 10px 25px rgba(0,0,0,.35);overflow:hidden}
    .lst-seba-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
    .lst-seba-card{background:var(--surface2,#f8fafc);border:1px solid var(--border-strong,rgba(0,0,0,.12));border-radius:14px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}
  `;
  document.head.appendChild(style);

  const overlay = document.createElement('div');
  overlay.id = 'liveStudioModal';
  overlay.className = 'lst-overlay';
  overlay.innerHTML = `
    <div class="lst-modal" onclick="event.stopPropagation()">
      <div class="lst-head">
        <div>
          <h3 id="lstModalTitle">🧰 লাইভ স্টুডিও টুল</h3>
          <span class="lst-brand-pill" id="lstBrandBadge">Online Photo Studio Shop</span>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <button type="button" class="light btn-sm" id="lstOrderHelpBtn">📝 অর্ডার করে নিন</button>
          <button type="button" class="icon-btn" onclick="closeLiveStudioTool()">✕</button>
        </div>
      </div>
      <div class="lst-body" id="lstModalBody"></div>
    </div>
  `;
  overlay.addEventListener('click', () => closeLiveStudioTool());
  document.body.appendChild(overlay);

  const TITLE_MAP = [
    { key: 'passport_sheet', words: ['পাসপোর্ট', 'passport', 'স্ট্যাম্প', 'প্রিন্ট লেআউট'] },
    { key: 'nid_joiner', words: ['এনআইডি', 'nid', 'আইডি কার্ড'] },
    { key: 'photo_compressor', words: ['কমপ্রেস', 'সাইজ কমান', 'টেলিটক', 'teletalk', 'kb'] },
    { key: 'signature_tool', words: ['স্বাক্ষর', 'signature', 'ব্যাকগ্রাউন্ড', 'background'] },
    { key: 'pdf_tools', words: ['পিডিএফ', 'pdf', 'মার্জ', 'merge'] },
    { key: 'invoice_maker', words: ['ইনভয়েস', 'ইনভয়েস', 'ক্যাশ মেমো', 'invoice', 'memo'] },
    { key: 'qr_barcode', words: ['কিউআর', 'qr', 'বারকোড', 'barcode'] },
    { key: 'font_converter', words: ['ইউনিকোড', 'বিজয়', 'বিজয়', 'ফন্ট', 'unicode'] },
    { key: 'calc_verify', words: ['জন্ম', 'মৃত্যু', 'বয়স', 'জমি', 'ক্যালকুলেটর'] },
    { key: 'bd_seba', words: ['সরকারি', 'অনলাইন সেবা', 'ভাতা', 'রেজাল্ট', 'পোর্টাল'] }
  ];

  function resolveToolKey(keyOrTitle) {
    const raw = String(keyOrTitle || '').trim();
    if (RENDERERS[raw]) return raw;
    const low = raw.toLowerCase();
    for (const item of TITLE_MAP) {
      if (item.words.some(w => low.includes(w))) return item.key;
    }
    return '';
  }

  window.tryOpenLiveToolByTitle = function (toolObj) {
    if (!toolObj) return false;
    return !!resolveToolKey(toolObj.tool_key || toolObj.title);
  };

  window.openLiveStudioTool = function (keyOrTitle, toolObj) {
    const key = resolveToolKey(keyOrTitle);
    if (!key || !RENDERERS[key]) {
      if (typeof orderCustomItem === 'function' && toolObj) {
        orderCustomItem(toolObj.title, Number(toolObj.price || 0), toolObj.desc || '');
      }
      return;
    }
    document.getElementById('lstBrandBadge').textContent = getBrandName();
    const helpBtn = document.getElementById('lstOrderHelpBtn');
    helpBtn.onclick = () => {
      closeLiveStudioTool();
      if (typeof orderCustomItem === 'function') {
        orderCustomItem(toolObj?.title || document.getElementById('lstModalTitle').textContent, Number(toolObj?.price || 20), toolObj?.desc || 'লাইভ টুল থেকে অর্ডার');
      }
    };
    const body = document.getElementById('lstModalBody');
    body.innerHTML = '';
    RENDERERS[key](body, document.getElementById('lstModalTitle'));
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  window.closeLiveStudioTool = function () {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  function renderPassportSheet(root, titleEl) {
    titleEl.textContent = '🪪 পাসপোর্ট / স্ট্যাম্প ছবি ও A4 প্রিন্ট শিট';
    root.innerHTML = `
      <div class="lst-grid">
        <div class="lst-box">
          <div class="lst-drop" onclick="document.getElementById('lstPpFile').click()">
            📤 ছবি আপলোড করুন (JPG / PNG)
            <input type="file" id="lstPpFile" accept="image/*" class="hidden">
          </div>
          <div style="margin-top:12px">
            <label>ছবির সাইজ</label>
            <select id="lstPpSize">
              <option value="38.1,48.26">পাসপোর্ট (BD) 1.5 × 1.9 ইঞ্চি</option>
              <option value="50.8,50.8">পাসপোর্ট (USA/Visa) 2 × 2 ইঞ্চি</option>
              <option value="22,27">স্ট্যাম্প (BD) 22 × 27 মিমি</option>
              <option value="48.26,38.1">জয়েন্ট ফটো 1.9 × 1.5 ইঞ্চি</option>
            </select>
            <div class="row2">
              <div><label>কপি সংখ্যা (১–৩০)</label><input type="number" id="lstPpCount" min="1" max="30" value="8"></div>
              <div><label>বর্ডার</label><select id="lstPpBorder"><option value="1">হ্যাঁ (কালো বর্ডার)</option><option value="0">না</option></select></div>
            </div>
            <div class="row2">
              <div><label>Brightness (<span id="lstPpBrV">100</span>%)</label><input type="range" id="lstPpBr" min="50" max="170" value="100"></div>
              <div><label>Contrast (<span id="lstPpCtV">100</span>%)</label><input type="range" id="lstPpCt" min="50" max="170" value="100"></div>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
            <button type="button" class="green" id="lstPpPrintBtn" style="flex:1">🖨️ A4 প্রিন্ট / Save PDF</button>
            <button type="button" class="light" id="lstPpDlBtn">⬇️ সিঙ্গেল PNG</button>
          </div>
        </div>
        <div>
          <div class="muted" style="margin-bottom:6px;font-weight:700">লাইভ A4 প্রিভিউ:</div>
          <div class="lst-preview-stage">
            <div class="lst-a4" id="lstPpA4"></div>
          </div>
        </div>
      </div>
    `;
    let imgObj = null;
    const fileIn = document.getElementById('lstPpFile');
    const a4 = document.getElementById('lstPpA4');

    function getFilteredDataUrl() {
      if (!imgObj) return '';
      const [wMm, hMm] = document.getElementById('lstPpSize').value.split(',').map(Number);
      const pxW = Math.round(wMm * 11.81), pxH = Math.round(hMm * 11.81);
      const c = document.createElement('canvas');
      c.width = pxW; c.height = pxH;
      const ctx = c.getContext('2d');
      const br = document.getElementById('lstPpBr').value;
      const ct = document.getElementById('lstPpCt').value;
      ctx.filter = `brightness(${br}%) contrast(${ct}%)`;
      const scale = Math.max(pxW / imgObj.width, pxH / imgObj.height);
      const dw = imgObj.width * scale, dh = imgObj.height * scale;
      ctx.drawImage(imgObj, (pxW - dw) / 2, (pxH - dh) / 2, dw, dh);
      return c.toDataURL('image/png');
    }

    function updatePreview() {
      document.getElementById('lstPpBrV').textContent = document.getElementById('lstPpBr').value;
      document.getElementById('lstPpCtV').textContent = document.getElementById('lstPpCt').value;
      if (!imgObj) {
        a4.innerHTML = '<div style="margin:auto;color:#94a3b8;font-size:13px">ছবি আপলোড করুন...</div>';
        return;
      }
      const url = getFilteredDataUrl();
      const [wMm, hMm] = document.getElementById('lstPpSize').value.split(',').map(Number);
      const cnt = Math.min(30, Math.max(1, Number(document.getElementById('lstPpCount').value || 1)));
      const bdr = document.getElementById('lstPpBorder').value === '1' ? '1px solid #000' : 'none';
      const scaleFactor = 340 / 210;
      const pw = (wMm * scaleFactor).toFixed(1), ph = (hMm * scaleFactor).toFixed(1);
      let html = '';
      for (let i = 0; i < cnt; i++) {
        html += `<img src="${url}" style="width:${pw}px;height:${ph}px;object-fit:cover;border:${bdr};display:block">`;
      }
      a4.innerHTML = html;
    }

    fileIn.onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = ev => { const im = new Image(); im.onload = () => { imgObj = im; updatePreview(); }; im.src = ev.target.result; };
      r.readAsDataURL(f);
    };
    ['lstPpSize', 'lstPpCount', 'lstPpBorder', 'lstPpBr', 'lstPpCt'].forEach(id => {
      document.getElementById(id).addEventListener('input', updatePreview);
    });
    document.getElementById('lstPpDlBtn').onclick = () => {
      if (!imgObj) return alert('আগে একটি ছবি আপলোড করুন।');
      const a = document.createElement('a'); a.href = getFilteredDataUrl(); a.download = 'studio-photo.png'; a.click();
    };
    document.getElementById('lstPpPrintBtn').onclick = () => {
      if (!imgObj) return alert('আগে একটি ছবি আপলোড করুন।');
      const url = getFilteredDataUrl();
      const [wMm, hMm] = document.getElementById('lstPpSize').value.split(',').map(Number);
      const cnt = Math.min(30, Math.max(1, Number(document.getElementById('lstPpCount').value || 1)));
      const bdr = document.getElementById('lstPpBorder').value === '1' ? '0.4mm solid #000' : 'none';
      let imgs = '';
      for (let i = 0; i < cnt; i++) imgs += `<img src="${url}" style="width:${wMm}mm;height:${hMm}mm;border:${bdr};object-fit:cover;display:block">`;
      const w = window.open('', '_blank');
      w.document.write(`<!doctype html><html><head><title>Print Photos - ${getBrandName()}</title><style>@page{size:A4;margin:8mm}body{margin:0;display:flex;flex-wrap:wrap;gap:3mm;align-content:flex-start}</style></head><body>${imgs}<script>setTimeout(()=>window.print(),350)<\/script></body></html>`);
      w.document.close();
    };
    updatePreview();
  }

  function renderNidJoiner(root, titleEl) {
    titleEl.textContent = '🆔 এনআইডি ফ্রন্ট-ব্যাক জয়েনার (A4 প্রিন্ট-রেডি)';
    root.innerHTML = `
      <div class="lst-grid">
        <div class="lst-box">
          <div class="row2">
            <div class="lst-drop" onclick="document.getElementById('lstNidF').click()">📄 সামনের অংশ<input type="file" id="lstNidF" accept="image/*" class="hidden"></div>
            <div class="lst-drop" onclick="document.getElementById('lstNidB').click()">📄 পিছনের অংশ<input type="file" id="lstNidB" accept="image/*" class="hidden"></div>
          </div>
          <div class="row2" style="margin-top:12px">
            <div><label>লেআউট</label><select id="lstNidMode"><option value="h">পাশাপাশি (Horizontal)</option><option value="v">উপরে-নিচে (Vertical)</option></select></div>
            <div><label>স্ক্যান মোড</label><select id="lstNidFilter"><option value="color">অরিজিনাল কালার</option><option value="magic">ম্যাজিক ক্লিয়ার</option><option value="bw">সাদা-কালো (ফটোকপি)</option></select></div>
          </div>
          <label class="chk-wrap" style="margin-bottom:14px"><input type="checkbox" id="lstNidBdr" checked> কালো বর্ডার রাখুন</label>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="green" id="lstNidDl" style="flex:1">⬇️ Download JPG</button>
            <button type="button" id="lstNidPrint" style="flex:1">🖨️ Print A4</button>
          </div>
        </div>
        <div class="lst-preview-stage">
          <canvas id="lstNidCanvas" style="max-width:100%;max-height:360px;background:#fff;border-radius:6px"></canvas>
        </div>
      </div>
    `;
    let fImg = null, bImg = null;
    const cvs = document.getElementById('lstNidCanvas'), ctx = cvs.getContext('2d');
    function draw() {
      const mode = document.getElementById('lstNidMode').value;
      const filt = document.getElementById('lstNidFilter').value;
      const bdr = document.getElementById('lstNidBdr').checked;
      const cw = 856, ch = 540, gap = 30, pad = 24;
      cvs.width = mode === 'h' ? (cw * 2 + gap + pad * 2) : (cw + pad * 2);
      cvs.height = mode === 'h' ? (ch + pad * 2) : (ch * 2 + gap + pad * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, cvs.width, cvs.height);
      ctx.filter = filt === 'bw' ? 'grayscale(100%) contrast(145%) brightness(108%)' : (filt === 'magic' ? 'contrast(120%) saturate(118%) brightness(105%)' : 'none');
      const drawCard = (img, x, y) => {
        if (img) ctx.drawImage(img, x, y, cw, ch);
        else {
          ctx.save(); ctx.filter = 'none'; ctx.fillStyle = '#f1f5f9'; ctx.fillRect(x, y, cw, ch);
          ctx.fillStyle = '#64748b'; ctx.font = 'bold 28px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('এখানে ছবি আপলোড করুন', x + cw / 2, y + ch / 2); ctx.restore();
        }
        if (bdr) { ctx.save(); ctx.filter = 'none'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3; ctx.strokeRect(x, y, cw, ch); ctx.restore(); }
      };
      drawCard(fImg, pad, pad);
      if (mode === 'h') drawCard(bImg, pad + cw + gap, pad);
      else drawCard(bImg, pad, pad + ch + gap);
    }
    const loadSide = (inputEl, setter) => {
      inputEl.onchange = e => {
        const f = e.target.files[0]; if (!f) return;
        const r = new FileReader(); r.onload = ev => { const im = new Image(); im.onload = () => { setter(im); draw(); }; im.src = ev.target.result; }; r.readAsDataURL(f);
      };
    };
    loadSide(document.getElementById('lstNidF'), im => { fImg = im; });
    loadSide(document.getElementById('lstNidB'), im => { bImg = im; });
    ['lstNidMode', 'lstNidFilter', 'lstNidBdr'].forEach(id => document.getElementById(id).addEventListener('change', draw));
    document.getElementById('lstNidDl').onclick = () => { const a = document.createElement('a'); a.href = cvs.toDataURL('image/jpeg', 0.95); a.download = 'nid-joined.jpg'; a.click(); };
    document.getElementById('lstNidPrint').onclick = () => {
      const dataUrl = cvs.toDataURL('image/jpeg', 0.95);
      const isH = document.getElementById('lstNidMode').value === 'h';
      const w = window.open('', '_blank');
      w.document.write(`<!doctype html><html><head><title>NID Print - ${getBrandName()}</title><style>@page{size:A4;margin:15mm}body{margin:0;text-align:center}img{width:${isH ? '176mm' : '86mm'};height:auto}</style></head><body><img src="${dataUrl}"><script>setTimeout(()=>window.print(),350)<\/script></body></html>`);
      w.document.close();
    };
    draw();
  }

  function renderCompressor(root, titleEl) {
    titleEl.textContent = '🗜️ ছবি কমপ্রেসর, ফরম্যাট কনভার্টার ও টেলিটক রিসাইজার';
    root.innerHTML = `
      <div class="lst-box">
        <div class="lst-drop" onclick="document.getElementById('lstCmpIn').click()">📤 যেকোনো ছবি নির্বাচন করুন<input type="file" id="lstCmpIn" accept="image/*" class="hidden"></div>
        <div class="row2" style="margin-top:12px">
          <div><label>প্রিসেট মোড</label><select id="lstCmpMode">
            <option value="kb">টার্গেট KB অনুযায়ী কমপ্রেস</option>
            <option value="tele_photo">টেলিটক ছবি (300 × 300 px, &lt;100KB)</option>
            <option value="tele_sig">টেলিটক স্বাক্ষর (300 × 80 px, &lt;60KB)</option>
          </select></div>
          <div><label>টার্গেট সাইজ (KB)</label><input type="number" id="lstCmpKb" value="80" min="5" max="2000"></div>
          <div><label>আউটপুট ফরম্যাট</label><select id="lstCmpFmt"><option value="image/jpeg">JPG</option><option value="image/png">PNG</option><option value="image/webp">WEBP</option></select></div>
        </div>
        <button type="button" class="btn-full" id="lstCmpGo">⚡ প্রসেস ও কনভার্ট করুন</button>
        <div id="lstCmpOut" class="hidden" style="margin-top:14px;text-align:center">
          <div id="lstCmpInfo" class="notice success"></div>
          <img id="lstCmpImg" style="max-width:100%;max-height:240px;border-radius:10px;border:1px solid #cbd5e1;margin-bottom:10px">
          <br><a id="lstCmpDl" class="btn green" download="compressed-image.jpg">⬇️ ডাউনলোড করুন</a>
        </div>
      </div>
    `;
    let srcImg = null, origKb = 0;
    document.getElementById('lstCmpIn').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      origKb = Math.round(f.size / 1024);
      const r = new FileReader(); r.onload = ev => { const im = new Image(); im.onload = () => { srcImg = im; }; im.src = ev.target.result; }; r.readAsDataURL(f);
    };
    document.getElementById('lstCmpGo').onclick = () => {
      if (!srcImg) return alert('আগে একটি ছবি আপলোড করুন।');
      const mode = document.getElementById('lstCmpMode').value;
      const fmt = document.getElementById('lstCmpFmt').value;
      let targetKb = Number(document.getElementById('lstCmpKb').value || 80);
      let w = srcImg.width, h = srcImg.height;
      if (mode === 'tele_photo') { w = 300; h = 300; targetKb = Math.min(targetKb, 95); }
      else if (mode === 'tele_sig') { w = 300; h = 80; targetKb = Math.min(targetKb, 55); }
      const c = document.createElement('canvas'), ctx = c.getContext('2d');
      let dataUrl = '', q = 0.92, scale = 1;
      for (let attempt = 0; attempt < 16; attempt++) {
        c.width = Math.max(40, Math.round(w * scale)); c.height = Math.max(20, Math.round(h * scale));
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(srcImg, 0, 0, c.width, c.height);
        dataUrl = c.toDataURL(fmt, q);
        const kb = Math.round((dataUrl.length * 3) / 4 / 1024);
        if (kb <= targetKb || (fmt === 'image/png' && attempt >= 4)) break;
        if (q > 0.25) q -= 0.14; else scale *= 0.8;
      }
      const finalKb = Math.round((dataUrl.length * 3) / 4 / 1024);
      document.getElementById('lstCmpImg').src = dataUrl;
      document.getElementById('lstCmpInfo').textContent = `আগের সাইজ: ${origKb} KB → নতুন সাইজ: ${finalKb} KB (${c.width}×${c.height} px)`;
      const ext = fmt.split('/')[1].replace('jpeg', 'jpg');
      const dl = document.getElementById('lstCmpDl');
      dl.href = dataUrl; dl.download = `photo-${c.width}x${c.height}.${ext}`;
      document.getElementById('lstCmpOut').classList.remove('hidden');
    };
  }

  function renderSignatureTool(root, titleEl) {
    titleEl.textContent = '✍️ ডিজিটাল স্বাক্ষর প্যাড ও ব্যাকগ্রাউন্ড রিমুভার';
    root.innerHTML = `
      <div class="lst-tabs">
        <button type="button" class="lst-tab active" id="lstSigT1">আঁকুন (Digital Pad)</button>
        <button type="button" class="lst-tab" id="lstSigT2">কাগজের স্বাক্ষরের BG রিমুভ</button>
      </div>
      <div id="lstSigPane1" class="lst-box">
        <div class="row2">
          <div><label>কলমের রঙ</label><input type="color" id="lstPadClr" value="#0f172a" style="height:44px;padding:4px"></div>
          <div><label>পুরুত্ব</label><input type="range" id="lstPadW" min="1" max="10" value="3"></div>
        </div>
        <canvas id="lstPadCvs" width="660" height="220" style="width:100%;background:#fff;border:2px dashed var(--primary);border-radius:12px;touch-action:none;cursor:crosshair"></canvas>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button type="button" class="green" id="lstPadSave" style="flex:1">⬇️ স্বচ্ছ PNG সেভ</button>
          <button type="button" class="danger" id="lstPadClrBtn">মুছুন</button>
        </div>
      </div>
      <div id="lstSigPane2" class="lst-box hidden">
        <div class="lst-drop" onclick="document.getElementById('lstSigUp').click()">📤 সাদা কাগজের স্বাক্ষরের ছবি দিন<input type="file" id="lstSigUp" accept="image/*" class="hidden"></div>
        <div class="row2" style="margin-top:10px">
          <div><label>থ্রেশহোল্ড (<span id="lstSigThV">165</span>)</label><input type="range" id="lstSigTh" min="60" max="245" value="165"></div>
          <div><label>স্বাক্ষরের রঙ</label><select id="lstSigInk"><option value="orig">অরিজিনাল</option><option value="#000000">কালো</option><option value="#0000cc">নীল</option></select></div>
        </div>
        <div style="background:repeating-conic-gradient(#cbd5e1 0% 25%,#fff 0% 50%) 50%/16px 16px;padding:10px;border-radius:10px;text-align:center">
          <canvas id="lstSigRmCvs" style="max-width:100%;max-height:200px"></canvas>
        </div>
        <button type="button" class="green btn-full" id="lstSigRmSave" style="margin-top:10px">⬇️ Transparent PNG ডাউনলোড</button>
      </div>
    `;
    const t1 = document.getElementById('lstSigT1'), t2 = document.getElementById('lstSigT2');
    t1.onclick = () => { t1.classList.add('active'); t2.classList.remove('active'); document.getElementById('lstSigPane1').classList.remove('hidden'); document.getElementById('lstSigPane2').classList.add('hidden'); };
    t2.onclick = () => { t2.classList.add('active'); t1.classList.remove('active'); document.getElementById('lstSigPane2').classList.remove('hidden'); document.getElementById('lstSigPane1').classList.add('hidden'); };

    const pad = document.getElementById('lstPadCvs'), pctx = pad.getContext('2d');
    let drawing = false;
    const getPos = e => { const r = pad.getBoundingClientRect(); return { x: (e.clientX - r.left) * (pad.width / r.width), y: (e.clientY - r.top) * (pad.height / r.height) }; };
    pad.onpointerdown = e => { drawing = true; const p = getPos(e); pctx.beginPath(); pctx.moveTo(p.x, p.y); };
    pad.onpointermove = e => { if (!drawing) return; const p = getPos(e); pctx.strokeStyle = document.getElementById('lstPadClr').value; pctx.lineWidth = document.getElementById('lstPadW').value; pctx.lineCap = 'round'; pctx.lineTo(p.x, p.y); pctx.stroke(); };
    window.addEventListener('pointerup', () => { drawing = false; });
    document.getElementById('lstPadClrBtn').onclick = () => pctx.clearRect(0, 0, pad.width, pad.height);
    document.getElementById('lstPadSave').onclick = () => { const a = document.createElement('a'); a.href = pad.toDataURL('image/png'); a.download = 'signature.png'; a.click(); };

    let sigImg = null;
    const rmCvs = document.getElementById('lstSigRmCvs'), rctx = rmCvs.getContext('2d');
    function processSigBg() {
      if (!sigImg) return;
      const th = Number(document.getElementById('lstSigTh').value);
      document.getElementById('lstSigThV').textContent = th;
      const ink = document.getElementById('lstSigInk').value;
      rmCvs.width = sigImg.width; rmCvs.height = sigImg.height;
      rctx.drawImage(sigImg, 0, 0);
      const idata = rctx.getImageData(0, 0, rmCvs.width, rmCvs.height), d = idata.data;
      const rgb = ink === '#000000' ? [0, 0, 0] : (ink === '#0000cc' ? [0, 0, 204] : null);
      for (let i = 0; i < d.length; i += 4) {
        const lum = (d[i] + d[i + 1] + d[i + 2]) / 3;
        if (lum > th) d[i + 3] = 0;
        else if (rgb) { d[i] = rgb[0]; d[i + 1] = rgb[1]; d[i + 2] = rgb[2]; }
      }
      rctx.putImageData(idata, 0, 0);
    }
    document.getElementById('lstSigUp').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader(); r.onload = ev => { const im = new Image(); im.onload = () => { sigImg = im; processSigBg(); }; im.src = ev.target.result; }; r.readAsDataURL(f);
    };
    document.getElementById('lstSigTh').oninput = processSigBg;
    document.getElementById('lstSigInk').onchange = processSigBg;
    document.getElementById('lstSigRmSave').onclick = () => {
      if (!sigImg) return alert('আগে স্বাক্ষরের ছবি আপলোড করুন।');
      const a = document.createElement('a'); a.href = rmCvs.toDataURL('image/png'); a.download = 'clean-signature.png'; a.click();
    };
  }

  function renderPdfTools(root, titleEl) {
    titleEl.textContent = '🖼️ ছবি থেকে PDF ও একাধিক PDF মার্জ';
    root.innerHTML = `
      <div class="lst-grid">
        <div class="lst-box">
          <h4 style="margin:0 0 10px">🖼️ একাধিক ছবি → A4 PDF</h4>
          <div class="lst-drop" onclick="document.getElementById('lstImg2PdfIn').click()">একাধিক ছবি (JPG/PNG) সিলেক্ট করুন<input type="file" id="lstImg2PdfIn" accept="image/*" multiple class="hidden"></div>
          <div id="lstImg2PdfCount" class="muted" style="margin:8px 0">০টি ছবি নির্বাচিত</div>
          <button type="button" class="btn-full" id="lstImg2PdfGo">⬇️ PDF তৈরি ও ডাউনলোড</button>
        </div>
        <div class="lst-box">
          <h4 style="margin:0 0 10px">🔗 একাধিক PDF ফাইল → ১টি PDF (Merge)</h4>
          <div class="lst-drop" onclick="document.getElementById('lstPdfMergeIn').click()">একাধিক PDF ফাইল সিলেক্ট করুন<input type="file" id="lstPdfMergeIn" accept="application/pdf" multiple class="hidden"></div>
          <div id="lstPdfMergeCount" class="muted" style="margin:8px 0">০টি PDF নির্বাচিত</div>
          <button type="button" class="green btn-full" id="lstPdfMergeGo">⬇️ মার্জ ও ডাউনলোড</button>
        </div>
      </div>
    `;
    document.getElementById('lstImg2PdfIn').onchange = e => { document.getElementById('lstImg2PdfCount').textContent = `${e.target.files.length}টি ছবি নির্বাচিত হয়েছে।`; };
    document.getElementById('lstPdfMergeIn').onchange = e => { document.getElementById('lstPdfMergeCount').textContent = `${e.target.files.length}টি PDF নির্বাচিত হয়েছে।`; };

    document.getElementById('lstImg2PdfGo').onclick = async () => {
      const files = document.getElementById('lstImg2PdfIn').files;
      if (!files.length) return alert('কমপক্ষে ১টি ছবি সিলেক্ট করুন।');
      await loadExtScript('https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js');
      const pdfDoc = await window.PDFLib.PDFDocument.create();
      for (const f of files) {
        const buf = await f.arrayBuffer();
        const isPng = f.type.includes('png');
        const img = isPng ? await pdfDoc.embedPng(buf) : await pdfDoc.embedJpg(buf);
        const page = pdfDoc.addPage([595.28, 841.89]);
        const pad = 20, maxW = 595.28 - pad * 2, maxH = 841.89 - pad * 2;
        const sc = Math.min(maxW / img.width, maxH / img.height);
        const dw = img.width * sc, dh = img.height * sc;
        page.drawImage(img, { x: (595.28 - dw) / 2, y: (841.89 - dh) / 2, width: dw, height: dh });
      }
      const bytes = await pdfDoc.save();
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })); a.download = 'images-to-pdf.pdf'; a.click();
    };

    document.getElementById('lstPdfMergeGo').onclick = async () => {
      const files = document.getElementById('lstPdfMergeIn').files;
      if (files.length < 2) return alert('মার্জ করতে কমপক্ষে ২টি PDF ফাইল সিলেক্ট করুন।');
      await loadExtScript('https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js');
      const merged = await window.PDFLib.PDFDocument.create();
      for (const f of files) {
        const doc = await window.PDFLib.PDFDocument.load(await f.arrayBuffer());
        const pages = await merged.copyPages(doc, doc.getPageIndices());
        pages.forEach(p => merged.addPage(p));
      }
      const bytes = await merged.save();
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })); a.download = 'merged.pdf'; a.click();
    };
  }

  function renderInvoiceMaker(root, titleEl) {
    titleEl.textContent = '🧾 ক্যাশ মেমো / ইনভয়েস মেকার';
    const shop = getShopInfo();
    root.innerHTML = `
      <div class="lst-box">
        <div class="row2">
          <div><label>দোকানের নাম</label><input id="lstInvShop" value="${esc(shop.shop_name || getBrandName())}"></div>
          <div><label>ঠিকানা ও মোবাইল</label><input id="lstInvAddr" value="${esc(shop.address || '')} · ${esc(getWaNumber())}"></div>
        </div>
        <div class="row2">
          <div><label>কাস্টমারের নাম</label><input id="lstInvCust" placeholder="কাস্টমারের নাম"></div>
          <div><label>রশিদ নং ও তারিখ</label><input id="lstInvNo" value="#INV-${Math.floor(1000 + Math.random() * 9000)} (${new Date().toLocaleDateString('bn-BD')})"></div>
        </div>
        <div id="lstInvRows"></div>
        <button type="button" class="light btn-sm" id="lstInvAddRow">+ আইটেম যোগ করুন</button>
        <div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;font-size:17px;font-weight:800">
          <span>মোট টাকা:</span><span id="lstInvTotal" style="color:var(--primary)">৳ 0.00</span>
        </div>
        <button type="button" class="green btn-full" id="lstInvPrint" style="margin-top:12px">🖨️ মেমো প্রিন্ট / Save PDF</button>
      </div>
    `;
    const rowsDiv = document.getElementById('lstInvRows');
    function calc() {
      let tot = 0;
      rowsDiv.querySelectorAll('.lst-inv-row').forEach(r => {
        tot += Number(r.querySelector('.iq').value || 0) * Number(r.querySelector('.ip').value || 0);
      });
      document.getElementById('lstInvTotal').textContent = '৳ ' + tot.toFixed(2);
      return tot;
    }
    function addRow(d = '', q = 1, p = 0) {
      const dEl = document.createElement('div');
      dEl.className = 'lst-inv-row row2';
      dEl.style.marginTop = '8px';
      dEl.innerHTML = `<input class="id" placeholder="বিবরণ (যেমন: পাসপোর্ট ছবি)" value="${esc(d)}"><input class="iq" type="number" min="1" value="${q}" placeholder="সংখ্যা"><input class="ip" type="number" min="0" value="${p}" placeholder="দাম (৳)">`;
      dEl.querySelectorAll('input').forEach(inp => inp.addEventListener('input', calc));
      rowsDiv.appendChild(dEl);
      calc();
    }
    addRow('ডিজিটাল সার্ভিস / প্রিন্ট', 1, 50);
    document.getElementById('lstInvAddRow').onclick = () => addRow('', 1, 0);
    document.getElementById('lstInvPrint').onclick = () => {
      const tot = calc();
      let trs = '';
      rowsDiv.querySelectorAll('.lst-inv-row').forEach((r, idx) => {
        const d = r.querySelector('.id').value, q = Number(r.querySelector('.iq').value || 0), p = Number(r.querySelector('.ip').value || 0);
        if (d) trs += `<tr><td>${idx + 1}</td><td>${esc(d)}</td><td>${q}</td><td>৳${p.toFixed(2)}</td><td>৳${(q * p).toFixed(2)}</td></tr>`;
      });
      const w = window.open('', '_blank');
      w.document.write(`<!doctype html><html><head><title>Invoice</title><style>body{font-family:Arial,sans-serif;padding:24px;color:#111}table{width:100%;border-collapse:collapse;margin-top:14px}th,td{border:1px solid #333;padding:8px;text-align:left}th{background:#f1f5f9}</style></head><body><h2 style="margin:0;text-align:center">${esc(document.getElementById('lstInvShop').value)}</h2><p style="margin:4px 0 16px;text-align:center;font-size:13px">${esc(document.getElementById('lstInvAddr').value)}</p><div style="display:flex;justify-content:space-between;font-size:14px"><b>গ্রাহক: ${esc(document.getElementById('lstInvCust').value || 'Cash Customer')}</b><span>${esc(document.getElementById('lstInvNo').value)}</span></div><table><tr><th>#</th><th>বিবরণ</th><th>পরিমাণ</th><th>দর</th><th>মোট</th></tr>${trs}<tr><td colspan="4" style="text-align:right"><b>সর্বমোট:</b></td><td><b>৳${tot.toFixed(2)}</b></td></tr></table><div style="margin-top:50px;display:flex;justify-content:space-between"><span>ক্রেতার স্বাক্ষর</span><span>বিক্রেতার স্বাক্ষর</span></div><script>setTimeout(()=>window.print(),300)<\/script></body></html>`);
      w.document.close();
    };
  }

  function renderQrBarcode(root, titleEl) {
    titleEl.textContent = '▦ QR কোড ও বারকোড জেনারেটর';
    root.innerHTML = `
      <div class="lst-grid">
        <div class="lst-box">
          <label>তৈরি করুন</label>
          <select id="lstQbType"><option value="qr">QR Code</option><option value="bar">Barcode (Code 128)</option></select>
          <label>তথ্য / লিংক / নম্বর লিখুন</label>
          <input id="lstQbTxt" value="${esc(location.origin)}" placeholder="Text or URL...">
          <div class="row2">
            <div><label>Foreground</label><input type="color" id="lstQbFg" value="#000000" style="height:40px;padding:3px"></div>
            <div><label>Background</label><input type="color" id="lstQbBg" value="#ffffff" style="height:40px;padding:3px"></div>
          </div>
          <button type="button" class="btn-full" id="lstQbGen">⚡ তৈরি করুন</button>
          <button type="button" class="green btn-full" id="lstQbDl" style="margin-top:8px">⬇️ Download PNG</button>
        </div>
        <div class="lst-preview-stage" style="background:#f8fafc">
          <div id="lstQbOut"></div>
          <svg id="lstBarOut" class="hidden"></svg>
        </div>
      </div>
    `;
    async function gen() {
      const t = document.getElementById('lstQbType').value;
      const val = document.getElementById('lstQbTxt').value.trim() || 'Hello';
      const fg = document.getElementById('lstQbFg').value, bg = document.getElementById('lstQbBg').value;
      const qDiv = document.getElementById('lstQbOut'), bSvg = document.getElementById('lstBarOut');
      if (t === 'qr') {
        bSvg.classList.add('hidden'); qDiv.classList.remove('hidden'); qDiv.innerHTML = '';
        await loadExtScript('https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js');
        new window.QRCode(qDiv, { text: val, width: 220, height: 220, colorDark: fg, colorLight: bg });
      } else {
        qDiv.classList.add('hidden'); bSvg.classList.remove('hidden');
        await loadExtScript('https://cdn.jsdelivr.net/npm/jsbarcode@3.11.5/dist/JsBarcode.all.min.js');
        window.JsBarcode(bSvg, val, { format: 'CODE128', lineColor: fg, background: bg, displayValue: true });
      }
    }
    document.getElementById('lstQbGen').onclick = gen;
    document.getElementById('lstQbDl').onclick = () => {
      const c = document.querySelector('#lstQbOut canvas');
      if (c && !document.getElementById('lstQbOut').classList.contains('hidden')) {
        const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'qrcode.png'; a.click();
      } else {
        const svg = document.getElementById('lstBarOut'), data = new XMLSerializer().serializeToString(svg);
        const a = document.createElement('a'); a.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(data); a.download = 'barcode.svg'; a.click();
      }
    };
    gen();
  }

  function renderFontConverter(root, titleEl) {
    titleEl.textContent = '🔤 বাংলা ফন্ট কনভার্টার (Unicode ↔ বিজয়)';
    root.innerHTML = `
      <div class="lst-box">
        <div class="lst-grid">
          <div><label>ইউনিকোড (Unicode / অভ্র)</label><textarea id="lstFcUni" rows="6" placeholder="এখানে ইউনিকোড বাংলা লিখুন..."></textarea><button type="button" class="btn-sm" id="lstFcCopyU">📋 কপি</button></div>
          <div><label>বিজয় ANSI (SutonnyMJ)</label><textarea id="lstFcBij" rows="6" placeholder="বিজয় টেক্সট..."></textarea><button type="button" class="btn-sm" id="lstFcCopyB">📋 কপি</button></div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
          <button type="button" id="lstFcU2B" style="flex:1">ইউনিকোড ➔ বিজয়</button>
          <button type="button" class="light" id="lstFcB2U" style="flex:1">বিজয় ➔ ইউনিকোড</button>
        </div>
      </div>
    `;
    const U2B_MAP = {'অ':'A','আ':'Av','ই':'B','ঈ':'C','উ':'D','ঊ':'E','ঋ':'F','এ':'G','ঐ':'H','ও':'I','ঔ':'J','ক':'K','খ':'L','গ':'M','ঘ':'N','ঙ':'O','চ':'P','ছ':'Q','জ':'R','ঝ':'S','ঞ':'T','ট':'U','ঠ':'V','ড':'W','ঢ':'X','ণ':'Y','ত':'Z','থ':'_','দ':'`','ধ':'a','ন':'b','প':'c','ফ':'d','ব':'e','ভ':'f','ম':'g','য':'h','র':'i','ল':'j','শ':'k','ষ':'l','স':'m','হ':'n','ড়':'o','ঢ়':'p','য়':'q','ৎ':'r','ং':'s','ঃ':'t','ঁ':'u','া':'v','ি':'w','ী':'x','ু':'y','ূ':'z','ৃ':'„','ে':'‡','ৈ':'‰','ো':'‡v','ৌ':'‡Š','্':'&','০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9','।':'|'};
    const B2U_MAP = {}; Object.keys(U2B_MAP).forEach(k => { if (U2B_MAP[k].length === 1) B2U_MAP[U2B_MAP[k]] = k; });
    document.getElementById('lstFcU2B').onclick = () => {
      let txt = document.getElementById('lstFcUni').value;
      txt = txt.replace(/([ক-হড়-য়])([িেৈ])/g, '$2$1');
      let out = ''; for (const ch of txt) out += (U2B_MAP[ch] ?? ch);
      document.getElementById('lstFcBij').value = out;
    };
    document.getElementById('lstFcB2U').onclick = () => {
      let txt = document.getElementById('lstFcBij').value.replace(/Av/g, 'আ').replace(/‡v/g, 'ো').replace(/‡Š/g, 'ৌ');
      let out = ''; for (const ch of txt) out += (B2U_MAP[ch] ?? ch);
      out = out.replace(/([িেৈ])([ক-হড়-য়])/g, '$2$1');
      document.getElementById('lstFcUni').value = out;
    };
    document.getElementById('lstFcCopyU').onclick = () => navigator.clipboard?.writeText(document.getElementById('lstFcUni').value);
    document.getElementById('lstFcCopyB').onclick = () => navigator.clipboard?.writeText(document.getElementById('lstFcBij').value);
  }

  function renderCalcVerify(root, titleEl) {
    titleEl.textContent = '👶 জন্ম/মৃত্যু যাচাই, বয়স ও জমি পরিমাপ ক্যালকুলেটর';
    root.innerHTML = `
      <div class="lst-tabs">
        <button type="button" class="lst-tab active" data-t="bdris">জন্ম ও মৃত্যু যাচাই</button>
        <button type="button" class="lst-tab" data-t="age">বয়স ক্যালকুলেটর</button>
        <button type="button" class="lst-tab" data-t="land">জমি পরিমাপ (শতাংশ/কাঠা)</button>
      </div>
      <div id="lstCvBdris" class="lst-box">
        <form action="https://everify.bdris.gov.bd/UBRNVerification/Search" method="post" target="_blank">
          <label>১৭ সংখ্যার জন্ম নিবন্ধন নম্বর</label>
          <input name="UBRN" maxlength="17" minlength="17" placeholder="200519154..." required>
          <label>জন্ম তারিখ (YYYY-MM-DD)</label>
          <input name="BirthDate" placeholder="2005-12-25" required>
          <button type="submit" class="green btn-full">✔ সরকারি সার্ভারে যাচাই করুন</button>
        </form>
      </div>
      <div id="lstCvAge" class="lst-box hidden">
        <label>জন্ম তারিখ নির্বাচন করুন</label><input type="date" id="lstAgeDob">
        <button type="button" class="btn-full" id="lstAgeBtn">হিসাব করুন</button>
        <div id="lstAgeRes" class="notice success hidden"></div>
      </div>
      <div id="lstCvLand" class="lst-box hidden">
        <div class="row2">
          <div><label>গড় দৈর্ঘ্য (ফুট)</label><input type="number" id="lstLandL" value="0"></div>
          <div><label>গড় প্রস্থ (ফুট)</label><input type="number" id="lstLandW" value="0"></div>
        </div>
        <div id="lstLandRes" class="notice info">ক্ষেত্রফল: 0 বর্গফুট · 0.00 শতাংশ · 0.00 কাঠা · 0.00 একর</div>
      </div>
    `;
    root.querySelectorAll('.lst-tab').forEach(b => b.onclick = () => {
      root.querySelectorAll('.lst-tab').forEach(x => x.classList.remove('active')); b.classList.add('active');
      ['bdris', 'age', 'land'].forEach(k => document.getElementById('lstCv' + k.charAt(0).toUpperCase() + k.slice(1)).classList.toggle('hidden', b.dataset.t !== k));
    });
    document.getElementById('lstAgeBtn').onclick = () => {
      const v = document.getElementById('lstAgeDob').value; if (!v) return;
      const d = new Date(v), now = new Date();
      let y = now.getFullYear() - d.getFullYear(), m = now.getMonth() - d.getMonth(), dy = now.getDate() - d.getDate();
      if (dy < 0) { m--; dy += 30; } if (m < 0) { y--; m += 12; }
      const r = document.getElementById('lstAgeRes'); r.classList.remove('hidden'); r.textContent = `বয়স: ${y} বছর ${m} মাস ${dy} দিন`;
    };
    const calcLand = () => {
      const sqft = Number(document.getElementById('lstLandL').value || 0) * Number(document.getElementById('lstLandW').value || 0);
      document.getElementById('lstLandRes').textContent = `ক্ষেত্রফল: ${sqft.toFixed(2)} বর্গফুট · ${(sqft / 435.6).toFixed(3)} শতাংশ · ${(sqft / 720).toFixed(3)} কাঠা · ${(sqft / 43560).toFixed(4)} একর`;
    };
    document.getElementById('lstLandL').oninput = calcLand;
    document.getElementById('lstLandW').oninput = calcLand;
  }

  function renderBdSeba(root, titleEl) {
    titleEl.textContent = '🌐 বাংলাদেশ অনলাইন সেবা, ভাতা ও রেজাল্ট পোর্টাল';
    const links = [
      ['🧾 NID সার্ভিস পোর্টাল', 'সেবা ও সংশোধন', 'https://services.nidw.gov.bd/'],
      ['👶 জন্ম ও মৃত্যু নিবন্ধন (BDRIS)', 'নতুন আবেদন ও সংশোধন', 'https://bdris.gov.bd/'],
      ['🤝 সামাজিক নিরাপত্তা ভাতা (DSS)', 'বয়স্ক/বিধবা/প্রতিবন্ধী ভাতা', 'https://dss.bhata.gov.bd/online-application'],
      ['🛂 ই-পাসপোর্ট আবেদন', 'পাসপোর্ট আবেদন ও স্ট্যাটাস', 'https://www.epassport.gov.bd/'],
      ['👮 পুলিশ ক্লিয়ারেন্স', 'অনলাইন পুলিশ ক্লিয়ারেন্স', 'https://pcc.police.gov.bd/'],
      ['📄 সাধারণ ডায়েরি (Online GD)', 'বাংলাদেশ পুলিশ GD', 'https://gd.police.gov.bd/'],
      ['🎓 শিক্ষা বোর্ড রেজাল্ট', 'SSC/HSC রেজাল্ট', 'http://www.educationboardresults.gov.bd/'],
      ['🌾 ভূমি উন্নয়ন কর ও খতিয়ান', 'স্মার্ট ভূমি সেবা', 'https://land.gov.bd/']
    ];
    root.innerHTML = `<div class="lst-seba-grid">${links.map(l => `<div class="lst-seba-card"><div><b>${l[0]}</b><div class="muted">${l[1]}</div></div><a class="btn btn-sm" href="${l[2]}" target="_blank" rel="noopener noreferrer">পোর্টাল খুলুন ↗</a></div>`).join('')}</div>`;
  }

  const RENDERERS = {
    passport_sheet: renderPassportSheet,
    nid_joiner: renderNidJoiner,
    photo_compressor: renderCompressor,
    signature_tool: renderSignatureTool,
    pdf_tools: renderPdfTools,
    invoice_maker: renderInvoiceMaker,
    qr_barcode: renderQrBarcode,
    font_converter: renderFontConverter,
    calc_verify: renderCalcVerify,
    bd_seba: renderBdSeba
  };

  // Auto-hook into index.html tool card clicks
  window.onToolCardClick = function (i) {
    const x = (getToolsCfg().tools || [])[i];
    if (!x) return;
    if (x.action === 'cvmaker') { handlePortalTarget('cvmaker'); return; }
    if (x.action === 'chat') { handlePortalTarget('chat'); return; }
    if (x.action === 'live' || x.tool_key || window.tryOpenLiveToolByTitle(x)) {
      window.openLiveStudioTool(x.tool_key || x.title, x);
      return;
    }
    orderCustomItem(x.title, Number(x.price || 0), x.desc);
  };
})();