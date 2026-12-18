/* ============================================================================
   pdf-studio-addon.js — Exact iLovePDF Design + Live Browser & AI PDF Tools
   ============================================================================ */
(function () {
  if (window.__pdfStudioLoaded) return;
  window.__pdfStudioLoaded = true;

  // 1. Default iLovePDF Config & Tools Catalog
  const DEFAULT_PDF_TOOLS = [
    { id: 'merge', cat: 'organize', mode: 'live', price: 0, bg: '#EE6C4D', ico: '⇅', title: 'Merge PDF', desc: 'Combine PDFs in the order you want with the easiest PDF merger available.', active: true },
    { id: 'split', cat: 'organize', mode: 'live', price: 0, bg: '#EE6C4D', ico: '✂️', title: 'Split PDF', desc: 'Separate one page or a whole set for easy conversion into independent PDF files.', active: true },
    { id: 'compress', cat: 'optimize', mode: 'order', price: 10, bg: '#8FBC5D', ico: '🗜️', title: 'Compress PDF', desc: 'Reduce file size while optimizing for maximal PDF quality.', active: true },
    { id: 'pdf2word', cat: 'convert', mode: 'order', price: 30, bg: '#5F83C6', ico: 'W', title: 'PDF to Word', desc: 'Easily convert your PDF files into easy to edit DOC and DOCX documents.', active: true },
    { id: 'pdf2ppt', cat: 'convert', mode: 'order', price: 30, bg: '#FF7651', ico: 'P', title: 'PDF to PowerPoint', desc: 'Turn your PDF files into easy to edit PPT and PPTX slideshows.', active: true },
    { id: 'pdf2xls', cat: 'convert', mode: 'order', price: 30, bg: '#5EA162', ico: 'X', title: 'PDF to Excel', desc: 'Pull data straight from PDFs into Excel spreadsheets in a few short seconds.', active: true },
    { id: 'word2pdf', cat: 'convert', mode: 'order', price: 15, bg: '#5F83C6', ico: 'W→', title: 'Word to PDF', desc: 'Make DOC and DOCX files easy to read by converting them to PDF.', active: true },
    { id: 'ppt2pdf', cat: 'convert', mode: 'order', price: 15, bg: '#FF7651', ico: 'P→', title: 'PowerPoint to PDF', desc: 'Make PPT and PPTX slideshows easy to view by converting them to PDF.', active: true },
    { id: 'xls2pdf', cat: 'convert', mode: 'order', price: 15, bg: '#5EA162', ico: 'X→', title: 'Excel to PDF', desc: 'Make EXCEL spreadsheets easy to read by converting them to PDF.', active: true },
    { id: 'editpdf', cat: 'edit', mode: 'order', price: 40, bg: '#AB6993', ico: '✎', title: 'Edit PDF', desc: 'Add text, images, shapes or freehand annotations to a PDF document.', active: true },
    { id: 'pdf2jpg', cat: 'convert', mode: 'ai_or_order', price: 15, bg: '#D6BF2D', ico: '🖼️', title: 'PDF to JPG', desc: 'Convert each PDF page into a JPG or extract all images contained in a PDF.', active: true },
    { id: 'jpg2pdf', cat: 'convert', mode: 'live', price: 0, bg: '#D6BF2D', ico: 'JPG', title: 'JPG to PDF', desc: 'Convert JPG/PNG images to PDF in seconds. Adjust orientation and margins.', active: true },
    { id: 'sign', cat: 'security', mode: 'order', price: 30, bg: '#4A7AAB', ico: '✒️', title: 'Sign PDF', desc: 'Sign yourself or request electronic signatures from others.', active: true },
    { id: 'watermark', cat: 'edit', mode: 'live', price: 0, bg: '#AB6993', ico: '💧', title: 'Watermark', desc: 'Stamp text over your PDF in seconds. Choose typography, opacity and size.', active: true },
    { id: 'rotate', cat: 'edit', mode: 'live', price: 0, bg: '#AB6993', ico: '↻', title: 'Rotate PDF', desc: 'Rotate your PDFs the way you need them. Rotate all pages at once!', active: true },
    { id: 'html2pdf', cat: 'convert', mode: 'order', price: 20, bg: '#D6BF2D', ico: 'HTML', title: 'HTML to PDF', desc: 'Convert webpages in HTML to PDF with a click or order.', active: true },
    { id: 'unlock', cat: 'security', mode: 'order', price: 30, bg: '#4A7AAB', ico: '🔓', title: 'Unlock PDF', desc: 'Remove PDF password security, giving you the freedom to use your PDFs.', active: true },
    { id: 'protect', cat: 'security', mode: 'order', price: 20, bg: '#4A7AAB', ico: '🛡️', title: 'Protect PDF', desc: 'Protect PDF files with a password. Encrypt PDF documents securely.', active: true },
    { id: 'organize', cat: 'organize', mode: 'live', price: 0, bg: '#EE6C4D', ico: '📑', title: 'Organize PDF', desc: 'Sort, extract or remove pages of your PDF file however you like.', active: true },
    { id: 'pdfa', cat: 'convert', mode: 'order', price: 25, bg: '#4A7AAB', ico: 'A', title: 'PDF to PDF/A', desc: 'Transform your PDF to ISO-standardized PDF/A for long-term archiving.', active: true },
    { id: 'repair', cat: 'optimize', mode: 'order', price: 40, bg: '#8FBC5D', ico: '🔧', title: 'Repair PDF', desc: 'Repair a damaged PDF and recover data from corrupt PDF files.', active: true },
    { id: 'pagenum', cat: 'edit', mode: 'live', price: 0, bg: '#AB6993', ico: '123', title: 'Page numbers', desc: 'Add page numbers into PDFs with ease. Choose position and typography.', active: true },
    { id: 'scan', cat: 'organize', mode: 'live', price: 0, bg: '#EE6C4D', ico: '📱', title: 'Scan to PDF', desc: 'Capture document photos from your phone and turn them into PDF instantly.', active: true },
    { id: 'ocr', cat: 'optimize', mode: 'ai', price: 0, bg: '#8FBC5D', ico: 'OCR', title: 'OCR PDF', desc: 'Easily convert scanned PDF or image into searchable text using AI.', active: true },
    { id: 'compare', cat: 'security', mode: 'order', price: 30, bg: '#4A7AAB', ico: '⚖️', title: 'Compare PDF', desc: 'Show a side-by-side document comparison and spot changes easily.', active: true },
    { id: 'redact', cat: 'security', mode: 'order', price: 30, bg: '#4A7AAB', ico: '██', title: 'Redact PDF', desc: 'Redact text and graphics to permanently remove sensitive information.', active: true },
    { id: 'crop', cat: 'edit', mode: 'order', price: 20, bg: '#AB6993', ico: '◩', title: 'Crop PDF', desc: 'Crop margins of PDF documents or select specific areas.', active: true },
    { id: 'forms', cat: 'edit', mode: 'order', price: 40, bg: '#AB6993', ico: '☑', title: 'PDF Forms', desc: 'Create interactive fillable PDFs or fill PDF forms professionally.', active: true, isNew: true },
    { id: 'ai_summarize', cat: 'intelligence', mode: 'ai', price: 0, bg: '#7253E2', ico: '✨', title: 'AI Summarizer', desc: 'Quickly generate concise summaries from PDFs in seconds using Gemini AI.', active: true, isNew: true },
    { id: 'ai_translate', cat: 'intelligence', mode: 'ai', price: 0, bg: '#7253E2', ico: '🌐', title: 'Translate PDF', desc: 'Easily translate PDF files powered by AI into Bengali or English.', active: true, isNew: true },
    { id: 'ai_markdown', cat: 'intelligence', mode: 'ai', price: 0, bg: '#7253E2', ico: '#{}', title: 'PDF to Markdown', desc: 'Easily turn PDFs into Markdown files. Headings, tables, and lists preserved.', active: true, isNew: true }
  ];

  const DEFAULT_PDF_CFG = {
    brand_txt: 'iLovePDF',
    hero_title: 'Every tool you need to work with PDFs in one place',
    hero_sub: 'Every tool you need to use PDFs, at your fingertips. All are 100% FREE and easy to use! Merge, split, compress, convert, rotate, unlock and watermark PDFs with just a few clicks.',
    tools: DEFAULT_PDF_TOOLS
  };

  function getPdfCfg() {
    const c = (typeof siteSettings !== 'undefined' && siteSettings.cms_config?.pdf_cfg) ? siteSettings.cms_config.pdf_cfg : {};
    return {
      brand_txt: c.brand_txt || DEFAULT_PDF_CFG.brand_txt,
      hero_title: c.hero_title || DEFAULT_PDF_CFG.hero_title,
      hero_sub: c.hero_sub || DEFAULT_PDF_CFG.hero_sub,
      tools: (Array.isArray(c.tools) && c.tools.length) ? c.tools : DEFAULT_PDF_TOOLS
    };
  }

  // 2. Inject Scoped Exact iLovePDF CSS (.ops-pdf-scope)
  const css = `
  .ops-pdf-scope{--ilp-red:#E5322D;--ilp-bg:#F5F5FA;--ilp-ink:#33333B;--ilp-mut:#47474F;--ilp-line:#E3E3EA;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Hind Siliguri",Roboto,sans-serif;background:var(--ilp-bg);color:var(--ilp-ink);line-height:1.5;overflow:hidden}
  .ops-pdf-scope .ilp-head{background:#fff;height:60px;padding:0 20px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--ilp-line);gap:12px}
  .ops-pdf-scope .ilp-brand{display:flex;align-items:center;gap:8px;font-weight:900;font-size:21px;color:#33333B;cursor:pointer;letter-spacing:-.5px}
  .ops-pdf-scope .ilp-brand span{color:var(--ilp-red)}
  .ops-pdf-scope .ilp-nav{display:flex;gap:16px;font-size:13.5px;font-weight:700;color:#33333B;align-items:center}
  .ops-pdf-scope .ilp-nav a{color:#33333B;cursor:pointer;text-transform:uppercase;letter-spacing:.3px}.ops-pdf-scope .ilp-nav a:hover{color:var(--ilp-red);text-decoration:none}
  .ops-pdf-scope .ilp-top-act{display:flex;gap:8px;align-items:center}
  .ops-pdf-scope .ilp-hero{text-align:center;padding:44px 18px 24px;background:radial-gradient(circle at 50% 0,#fff 0%,#F5F5FA 75%)}
  .ops-pdf-scope .ilp-hero h1{font-size:clamp(26px,4vw,42px);font-weight:800;color:#33333B;margin:0 auto 12px;max-width:840px;line-height:1.2}
  .ops-pdf-scope .ilp-hero p{font-size:clamp(15px,2vw,19px);color:#47474F;max-width:820px;margin:0 auto;line-height:1.55}
  .ops-pdf-scope .ilp-filter{display:flex;flex-wrap:wrap;justify-content:center;gap:9px;padding:18px 16px 26px;max-width:1180px;margin:0 auto}
  .ops-pdf-scope .ilp-tag{padding:8px 18px;border-radius:99px;background:#fff;border:1px solid #D8D8E2;color:#33333B;font-size:14px;font-weight:600;cursor:pointer;transition:.15s}
  .ops-pdf-scope .ilp-tag:hover{border-color:#33333B}
  .ops-pdf-scope .ilp-tag.active{background:#33333B;color:#fff;border-color:#33333B}
  .ops-pdf-scope .ilp-tag.wf{border-color:#EE6C4D;color:#EE6C4D}
  .ops-pdf-scope .ilp-tag.wf.active{background:#EE6C4D;color:#fff}
  .ops-pdf-scope .ilp-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;max-width:1280px;margin:0 auto;padding:0 18px 46px}
  .ops-pdf-scope .ilp-card{background:#fff;border:1px solid #ECECF2;border-radius:8px;padding:24px 22px;cursor:pointer;transition:.2s;position:relative;display:flex;flex-direction:column;text-align:left;box-shadow:0 2px 10px rgba(0,0,0,.02)}
  .ops-pdf-scope .ilp-card:hover{background:#FCFCFE;box-shadow:0 10px 26px rgba(0,0,0,.07);transform:translateY(-2px);border-color:#D2D2DE}
  .ops-pdf-scope .ilp-ico{width:48px;height:48px;border-radius:10px;display:grid;place-items:center;color:#fff;font-weight:900;font-size:19px;margin-bottom:14px;flex-shrink:0}
  .ops-pdf-scope .ilp-card h3{font-size:18px;font-weight:700;color:#33333B;margin:0 0 8px}
  .ops-pdf-scope .ilp-card p{font-size:13.5px;color:#707078;margin:0;line-height:1.5;flex:1}
  .ops-pdf-scope .ilp-badge{position:absolute;top:14px;right:14px;font-size:11px;font-weight:700;padding:3px 10px;border-radius:99px}
  .ops-pdf-scope .ilp-badge.new{background:#EFEBFD;color:#7253E2}
  .ops-pdf-scope .ilp-badge.live{background:#ECFDF5;color:#059669}
  .ops-pdf-scope .ilp-badge.ord{background:#FFF7ED;color:#C2410C}
  .ops-pdf-scope .ilp-foot-blk{background:#fff;border-top:1px solid var(--ilp-line);padding:46px 18px;text-align:center}
  .ops-pdf-scope .ilp-way-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;max-width:1100px;margin:24px auto 0;text-align:left}
  .ops-pdf-scope .ilp-way-card{background:#F5F5FA;border-radius:14px;padding:24px;border:1px solid var(--ilp-line);cursor:pointer;transition:.2s}
  .ops-pdf-scope .ilp-way-card:hover{border-color:#E5322D}
  .ops-pdf-scope .ilp-footer{background:#F5F5FA;border-top:1px solid var(--ilp-line);padding:26px 18px;text-align:center;color:#707078;font-size:13.5px}
  @media(max-width:1024px){.ops-pdf-scope .ilp-grid{grid-template-columns:repeat(3,1fr)}.ops-pdf-scope .ilp-nav{display:none}}
  @media(max-width:740px){.ops-pdf-scope .ilp-grid{grid-template-columns:repeat(2,1fr)}.ops-pdf-scope .ilp-way-grid{grid-template-columns:1fr}}
  @media(max-width:460px){.ops-pdf-scope .ilp-grid{grid-template-columns:1fr}}`;
  const st = document.createElement('style');
  st.id = 'pdfStudioAddonCss';
  st.textContent = css;
  document.head.appendChild(st);

  // 3. Inject #view-pdfstudio & Interactive Workspace Modal
  const custPanel = document.getElementById('customerPanel');
  if (custPanel && !document.getElementById('view-pdfstudio')) {
    const sec = document.createElement('section');
    sec.id = 'view-pdfstudio';
    sec.className = 'hidden';
    sec.innerHTML = '<div id="pdfScopeRender" class="ops-pdf-scope"></div>';
    custPanel.appendChild(sec);
  }

  if (!document.getElementById('pdfWorkModal')) {
    const m = document.createElement('div');
    m.id = 'pdfWorkModal';
    m.className = 'modal-bg hidden';
    m.onclick = e => { if (e.target === m) m.classList.add('hidden'); };
    m.innerHTML = `<div class="modal-box" style="max-width:560px;max-height:90vh;overflow-y:auto">
      <div class="app-top" style="margin-bottom:10px">
        <div style="display:flex;align-items:center;gap:10px"><div id="pwIco" style="width:36px;height:36px;border-radius:9px;display:grid;place-items:center;color:#fff;font-weight:800"></div><div><h3 id="pwTitle" style="margin:0">Tool</h3><div class="muted" id="pwSub"></div></div></div>
        <button type="button" class="icon-btn" style="width:34px;height:34px" onclick="document.getElementById('pdfWorkModal').classList.add('hidden')">✕</button>
      </div>
      <div id="pwBody"></div>
    </div>`;
    document.body.appendChild(m);
  }

  // 4. Render Exact iLovePDF View
  let pdfCatFilter = 'all';
  window.renderPdfStudioView = function () {
    const host = document.getElementById('pdfScopeRender');
    if (!host) return;
    const cfg = getPdfCfg();
    const cats = [
      { k: 'all', l: 'All' }, { k: 'organize', l: 'Organize PDF' }, { k: 'optimize', l: 'Optimize PDF' },
      { k: 'convert', l: 'Convert PDF' }, { k: 'edit', l: 'Edit PDF' }, { k: 'security', l: 'PDF Security' },
      { k: 'intelligence', l: 'PDF Intelligence', wf: true }
    ];
    const tools = (cfg.tools || []).filter(t => t.active !== false);
    const filtered = tools.filter(t => pdfCatFilter === 'all' || t.cat === pdfCatFilter);

    const cardsHtml = filtered.map(t => {
      const badge = t.isNew
        ? '<span class="ilp-badge new">New!</span>'
        : (t.mode === 'live' ? '<span class="ilp-badge live">⚡ Live</span>' : (t.mode === 'ai' ? '<span class="ilp-badge new">🤖 AI</span>' : `<span class="ilp-badge ord">${Number(t.price) > 0 ? '৳' + t.price : 'অর্ডার'}</span>`));
      return `<div class="ilp-card" onclick="openPdfToolWorkspace('${esc(t.id)}')">
        ${badge}
        <div class="ilp-ico" style="background:${esc(t.bg || '#EE6C4D')}">${esc(t.ico || '📄')}</div>
        <h3>${esc(t.title)}</h3>
        <p>${esc(t.desc)}</p>
      </div>`;
    }).join('');

    host.innerHTML = `
      <header class="ilp-head">
        <div class="ilp-brand" onclick="navTo('pdfstudio')">I <span>❤️</span> ${esc(cfg.brand_txt)}</div>
        <nav class="ilp-nav">
          <a onclick="setPdfCatFilter('all')">All PDF Tools</a>
          <a onclick="openPdfToolWorkspace('merge')">Merge PDF</a>
          <a onclick="openPdfToolWorkspace('split')">Split PDF</a>
          <a onclick="openPdfToolWorkspace('ai_summarize')">AI Summarizer</a>
          <a onclick="navTo('aichat')">আমার এআই</a>
        </nav>
        <div class="ilp-top-act">
          <button type="button" class="btn-sm" style="background:#7253E2" onclick="navTo('aichat')">🤖 AI চ্যাট</button>
          <button type="button" class="btn-sm light" onclick="navTo('portal')">🏪 পোর্টাল</button>
        </div>
      </header>
      <div class="ilp-hero">
        <h1>${esc(cfg.hero_title)}</h1>
        <p>${esc(cfg.hero_sub)}</p>
      </div>
      <div class="ilp-filter">
        ${cats.map(c => `<div class="ilp-tag ${c.wf ? 'wf' : ''} ${pdfCatFilter === c.k ? 'active' : ''}" onclick="setPdfCatFilter('${c.k}')">${esc(c.l)}</div>`).join('')}
      </div>
      <div class="ilp-grid">${cardsHtml}</div>
      <div class="ilp-foot-blk">
        <h2 style="font-size:28px;font-weight:800;margin:0;color:#33333B">Work your way</h2>
        <div class="ilp-way-grid">
          <div class="ilp-way-card" onclick="navTo('tools')"><h3 style="margin:0 0 6px;color:#33333B">🧰 ডিজিটাল স্টুডিও টুলস</h3><p style="margin:0;color:#47474F;font-size:14px">স্টুডিও ও কম্পিউটার দোকানের ফটো, ইনভয়েস এবং ডকুমেন্ট টুলস।</p></div>
          <div class="ilp-way-card" onclick="navTo('aichat')"><h3 style="margin:0 0 6px;color:#33333B">🤖 লাইভ AI অ্যাসিস্ট্যান্ট</h3><p style="margin:0;color:#47474F;font-size:14px">Gemini AI API দিয়ে তাৎক্ষণিক লেখা, অনুবাদ ও PDF সামারি তৈরি করুন।</p></div>
          <div class="ilp-way-card" onclick="navTo('shop')"><h3 style="margin:0 0 6px;color:#33333B">🏬 Online Photo Studio Shop</h3><p style="margin:0;color:#47474F;font-size:14px">অর্ডার করুন কিংবা দোকানের সকল সেবা ও প্রোফাইল দেখুন।</p></div>
        </div>
      </div>
      <footer class="ilp-footer">© ${new Date().getFullYear()} ${esc(cfg.brand_txt)} · Online Photo Studio Shop</footer>`;
  };

  window.setPdfCatFilter = function (cat) { pdfCatFilter = cat; window.renderPdfStudioView(); };

  // 5. Dynamic Library Loaders (pdf-lib & pdf.js)
  function loadScriptOnce(url) {
    return new Promise((res, rej) => {
      if (document.querySelector(`script[src="${url}"]`)) return res();
      const s = document.createElement('script'); s.src = url;
      s.onload = res; s.onerror = () => rej(new Error('Library load failed: ' + url));
      document.head.appendChild(s);
    });
  }
  async function ensurePdfLib() {
    if (!window.PDFLib) await loadScriptOnce('https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js');
    return window.PDFLib;
  }
  async function ensurePdfJs() {
    if (!window.pdfjsLib) {
      await loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    }
    return window.pdfjsLib;
  }
  function saveBlob(bytes, name, mime = 'application/pdf') {
    const b = new Blob([bytes], { type: mime }), u = URL.createObjectURL(b), a = document.createElement('a');
    a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 4000);
  }
  function parsePageRanges(str, maxPages) {
    if (!str.trim()) return Array.from({ length: maxPages }, (_, i) => i);
    const out = new Set();
    str.split(',').forEach(part => {
      const m = part.trim().match(/^(\d+)(?:-(\d+))?$/);
      if (!m) return;
      const a = Math.max(1, parseInt(m[1], 10)), b = Math.min(maxPages, m[2] ? parseInt(m[2], 10) : a);
      for (let i = a; i <= b; i++) out.add(i - 1);
    });
    return [...out];
  }
  async function extractPdfTextOrImage(file) {
    if (file.type.startsWith('image/')) {
      const b64 = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result.split(',')[1]); r.onerror = rej; r.readAsDataURL(file); });
      return { isImage: true, mime: file.type, b64, text: '' };
    }
    const pdfjs = await ensurePdfJs();
    const buf = await file.arrayBuffer();
    const pdf = await pdfjs.getDocument({ data: buf }).promise;
    let text = '';
    const limit = Math.min(pdf.numPages, 15);
    for (let i = 1; i <= limit; i++) {
      const page = await pdf.getPage(i);
      const tc = await page.getTextContent();
      text += `\n--- Page ${i} ---\n` + tc.items.map(it => it.str).join(' ');
    }
    if (text.trim().length > 25) return { isImage: false, text: text.trim() };
    // Fallback for scanned PDF: render page 1 as JPEG for Gemini Vision OCR!
    const page1 = await pdf.getPage(1), vp = page1.getViewport({ scale: 1.5 });
    const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
    await page1.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
    return { isImage: true, mime: 'image/jpeg', b64: c.toDataURL('image/jpeg', 0.85).split(',')[1], text: '' };
  }

  // 6. Interactive Live PDF Workspace Modal
  window.openPdfToolWorkspace = function (toolId) {
    const cfg = getPdfCfg();
    const t = (cfg.tools || []).find(x => x.id === toolId) || DEFAULT_PDF_TOOLS.find(x => x.id === toolId);
    if (!t) return;
    document.getElementById('pwIco').style.background = t.bg || '#EE6C4D';
    document.getElementById('pwIco').textContent = t.ico || '📄';
    document.getElementById('pwTitle').textContent = t.title;
    document.getElementById('pwSub').textContent = t.desc;
    const body = document.getElementById('pwBody');
    document.getElementById('pdfWorkModal').classList.remove('hidden');

    // MODE A: Live In-Browser PDF Tools
    if (t.mode === 'live') {
      let extraInputs = '';
      if (t.id === 'split' || t.id === 'organize') extraInputs = '<label>পেজ নম্বর দিন (যেমন: 1-3, 5 — খালি রাখলে সব)</label><input id="pwPages" placeholder="1-3, 5">';
      else if (t.id === 'rotate') extraInputs = '<label>কত ডিগ্রি ঘোরাবেন?</label><select id="pwAngle"><option value="90">90° Clockwise</option><option value="180">180°</option><option value="270">270°</option></select>';
      else if (t.id === 'watermark') extraInputs = '<label>ওয়াটারমার্ক লেখা</label><input id="pwWmText" value="CONFIDENTIAL"><label>অপাসিটি (0.1 - 1.0)</label><input id="pwWmOp" type="number" step="0.1" min="0.1" max="1" value="0.25">';
      else if (t.id === 'pagenum') extraInputs = '<label>পজিশন</label><select id="pwPgPos"><option value="center">Bottom Center</option><option value="right">Bottom Right</option></select>';

      const isMulti = t.id === 'merge' || t.id === 'jpg2pdf' || t.id === 'scan';
      const accept = (t.id === 'jpg2pdf' || t.id === 'scan') ? 'image/*' : '.pdf,application/pdf';
      body.innerHTML = `
        <div class="notice success" style="margin-top:0">⚡ <b>ফ্রি লাইভ টুল:</b> আপনার ফাইল ব্রাউজারেই প্রসেস হয়ে সাথে সাথে ডাউনলোড হবে।</div>
        <label>ফাইল নির্বাচন করুন ${isMulti ? '(একাধিক সিলেক্ট করা যাবে)' : ''}</label>
        <div class="file-drop-box"><input type="file" id="pwFiles" accept="${accept}" ${isMulti ? 'multiple' : ''} style="margin:0;padding:4px;border:0;background:transparent"></div>
        ${extraInputs}
        <div id="pwStatus" class="muted" style="margin-bottom:10px"></div>
        <button type="button" id="pwRunBtn" class="btn-full">⚡ প্রসেস ও ডাউনলোড করুন</button>`;

      document.getElementById('pwRunBtn').onclick = async function () {
        const files = [...(document.getElementById('pwFiles').files || [])];
        if (!files.length) return alert('অনুগ্রহ করে ফাইল সিলেক্ট করুন!');
        const stEl = document.getElementById('pwStatus');
        this.disabled = true; stEl.textContent = 'প্রসেসিং হচ্ছে, অপেক্ষা করুন...';
        try {
          const { PDFDocument, rgb, degrees, StandardFonts } = await ensurePdfLib();
          if (t.id === 'merge') {
            if (files.length < 2) throw new Error('মার্জ করতে কমপক্ষে ২টি PDF ফাইল দিন।');
            const out = await PDFDocument.create();
            for (const f of files) {
              const src = await PDFDocument.load(await f.arrayBuffer());
              const pages = await out.copyPages(src, src.getPageIndices());
              pages.forEach(p => out.addPage(p));
            }
            saveBlob(await out.save(), 'merged.pdf');
          } else if (t.id === 'jpg2pdf' || t.id === 'scan') {
            const out = await PDFDocument.create();
            for (const f of files) {
              let bytes = await f.arrayBuffer(), img;
              if (f.type === 'image/png') img = await out.embedPng(bytes);
              else if (f.type === 'image/jpeg' || f.type === 'image/jpg') img = await out.embedJpg(bytes);
              else {
                const url = URL.createObjectURL(f), im = new Image();
                await new Promise((r, j) => { im.onload = r; im.onerror = j; im.src = url; });
                const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height;
                cv.getContext('2d').drawImage(im, 0, 0); URL.revokeObjectURL(url);
                const jb = await (await fetch(cv.toDataURL('image/jpeg', 0.92))).arrayBuffer();
                img = await out.embedJpg(jb);
              }
              const page = out.addPage([595.28, 841.89]);
              const s = Math.min(555 / img.width, 800 / img.height);
              const w = img.width * s, h = img.height * s;
              page.drawImage(img, { x: (595.28 - w) / 2, y: (841.89 - h) / 2, width: w, height: h });
            }
            saveBlob(await out.save(), 'images_to_pdf.pdf');
          } else if (t.id === 'split' || t.id === 'organize') {
            const src = await PDFDocument.load(await files[0].arrayBuffer());
            const idxs = parsePageRanges(document.getElementById('pwPages').value, src.getPageCount());
            if (!idxs.length) throw new Error('সঠিক পেজ নম্বর দিন (যেমন: 1-2)।');
            const out = await PDFDocument.create();
            const pages = await out.copyPages(src, idxs);
            pages.forEach(p => out.addPage(p));
            saveBlob(await out.save(), 'split_pages.pdf');
          } else if (t.id === 'rotate') {
            const doc = await PDFDocument.load(await files[0].arrayBuffer());
            const ang = parseInt(document.getElementById('pwAngle').value, 10) || 90;
            doc.getPages().forEach(p => p.setRotation(degrees((p.getRotation().angle + ang) % 360)));
            saveBlob(await doc.save(), 'rotated.pdf');
          } else if (t.id === 'watermark') {
            const doc = await PDFDocument.load(await files[0].arrayBuffer());
            const font = await doc.embedFont(StandardFonts.HelveticaBold);
            const txt = document.getElementById('pwWmText').value || 'WATERMARK';
            const op = parseFloat(document.getElementById('pwWmOp').value) || 0.25;
            doc.getPages().forEach(p => {
              const { width, height } = p.getSize();
              p.drawText(txt, { x: width * 0.2, y: height * 0.45, size: Math.min(48, width / 9), font, color: rgb(0.5, 0.5, 0.5), opacity: op, rotate: degrees(35) });
            });
            saveBlob(await doc.save(), 'watermarked.pdf');
          } else if (t.id === 'pagenum') {
            const doc = await PDFDocument.load(await files[0].arrayBuffer());
            const font = await doc.embedFont(StandardFonts.Helvetica);
            const pos = document.getElementById('pwPgPos').value;
            const pages = doc.getPages();
            pages.forEach((p, i) => {
              const { width } = p.getSize();
              p.drawText(`${i + 1} / ${pages.length}`, { x: pos === 'right' ? width - 70 : width / 2 - 15, y: 20, size: 11, font, color: rgb(0.2, 0.2, 0.2) });
            });
            saveBlob(await doc.save(), 'numbered.pdf');
          }
          stEl.innerHTML = '<b style="color:#10b981">✓ সফল! আপনার ফাইল ডাউনলোড শুরু হয়েছে।</b>';
        } catch (err) {
          stEl.innerHTML = `<span style="color:#ef4444">ত্রুটি: ${esc(err.message)}</span>`;
        } finally { this.disabled = false; }
      };
      return;
    }

    // MODE B: Live AI PDF Tools (Gemini API)
    if (t.mode === 'ai') {
      const langOpt = t.id === 'ai_translate'
        ? '<label>কোন ভাষায় অনুবাদ করবেন?</label><select id="pwAiLang"><option value="Bengali">বাংলা (Bengali)</option><option value="English">ইংরেজি (English)</option><option value="Arabic">আরবি (Arabic)</option></select>' : '';
      body.innerHTML = `
        <div class="notice info" style="margin-top:0">🤖 <b>Gemini AI অটো প্রসেসিং:</b> আপনার PDF বা স্ক্যান করা ছবি আপলোড করুন, AI লাইভ প্রসেস করে দেবে।</div>
        <label>PDF বা ছবি আপলোড করুন</label>
        <div class="file-drop-box"><input type="file" id="pwAiFile" accept=".pdf,image/*" style="margin:0;padding:4px;border:0;background:transparent"></div>
        ${langOpt}
        <label>অতিরিক্ত নির্দেশনা (ঐচ্ছিক)</label><input id="pwAiPrompt" placeholder="যেমন: মূল পয়েন্টগুলো বাংলায় বুলেট করে দাও...">
        <button type="button" id="pwAiRun" class="btn-full" style="background:linear-gradient(135deg,#7253E2,#4285f4)">✨ AI দিয়ে প্রসেস করুন</button>
        <div id="pwAiOutWrap" class="hidden" style="margin-top:14px">
          <div class="app-top" style="margin-bottom:6px"><b>AI ফলাফল:</b><div style="display:flex;gap:6px"><button type="button" class="light btn-sm" id="pwAiCopy">📋 কপি</button><button type="button" class="green btn-sm" id="pwAiDl">⬇️ .txt</button></div></div>
          <textarea id="pwAiResult" rows="8" style="margin:0"></textarea>
        </div>`;
      document.getElementById('pwAiRun').onclick = async function () {
        const f = document.getElementById('pwAiFile').files[0];
        if (!f) return alert('PDF বা ছবি ফাইল দিন!');
        const btn = this; btn.disabled = true; btn.textContent = 'AI প্রসেস করছে...';
        try {
          const ext = await extractPdfTextOrImage(f);
          const extra = document.getElementById('pwAiPrompt').value.trim();
          let prompt = '';
          if (t.id === 'ai_summarize') prompt = 'Summarize this document clearly with key bullet points in the language requested or Bengali/English.';
          else if (t.id === 'ai_translate') prompt = `Translate the entire document accurately into ${document.getElementById('pwAiLang').value}, preserving structure.`;
          else if (t.id === 'ai_markdown') prompt = 'Convert this document into clean, well-formatted Markdown with headings, lists, and tables.';
          else prompt = 'Extract all text from this scanned document/image accurately (OCR).';
          if (extra) prompt += '\nUser instruction: ' + extra;

          let ans = '';
          if (ext.isImage) {
            ans = await window.askGeminiAI(null, { parts: [{ text: prompt }, { inlineData: { mimeType: ext.mime, data: ext.b64 } }] });
          } else {
            ans = await window.askGeminiAI(prompt + '\n\nDocument Content:\n' + ext.text.slice(0, 28000));
          }
          document.getElementById('pwAiOutWrap').classList.remove('hidden');
          document.getElementById('pwAiResult').value = ans;
          document.getElementById('pwAiCopy').onclick = () => navigator.clipboard?.writeText(ans);
          document.getElementById('pwAiDl').onclick = () => saveBlob(ans, t.id + '_result.txt', 'text/plain;charset=utf-8');
        } catch (err) {
          alert(err.message);
        } finally { btn.disabled = false; btn.textContent = '✨ AI দিয়ে প্রসেস করুন'; }
      };
      return;
    }

    // MODE C: Shop Order / Hybrid AI Help
    body.innerHTML = `
      <div class="notice info" style="margin-top:0"><b>${esc(t.title)}</b> — সার্ভিস ফি: <b>${Number(t.price) > 0 ? '৳ ' + t.price : 'আলোচনা সাপেক্ষে / ফ্রি'}</b></div>
      <p class="muted">${esc(t.desc)}</p>
      <div style="display:grid;gap:10px;margin-top:14px">
        <button type="button" class="btn-full" onclick="document.getElementById('pdfWorkModal').classList.add('hidden');orderCustomItem('${esc(t.title)}',${Number(t.price || 0)},'${esc(t.desc)}')">📝 ফাইলসহ অর্ডার জমা দিন</button>
        <button type="button" class="btn-full light" onclick="document.getElementById('pdfWorkModal').classList.add('hidden');navTo('aichat')">🤖 আমার এআই-এর সাহায্য নিন</button>
      </div>`;
  };

  // 7. Inject Admin CMS Tab for AI API Key & iLovePDF Tools Editor
  const pSubHolder = document.getElementById('asec-portal');
  const pTabsBar = pSubHolder ? pSubHolder.querySelector('.admin-tabs') : null;
  if (pTabsBar && !document.getElementById('ptab-aipdf')) {
    const b = document.createElement('button');
    b.type = 'button'; b.id = 'ptab-aipdf'; b.className = 'admin-tab';
    b.textContent = '🤖 AI ও iLovePDF CMS';
    b.onclick = () => window.openPortalEditorSub('aipdf');
    pTabsBar.appendChild(b);

    const div = document.createElement('div');
    div.id = 'psub-aipdf';
    div.className = 'hidden';
    div.innerHTML = `
      <form id="aiCfgAdminForm" class="app-card" style="margin-bottom:16px">
        <h4 style="margin:0 0 10px">🤖 লাইভ Gemini AI API সেটিংস (সব ইউজার ও AI PDF টুলের জন্য)</h4>
        <div class="row2">
          <div><label>Google Gemini API Key (ফ্রি AIza...)</label><input id="edAiApiKey" type="password" placeholder="AIza..."></div>
          <div><label>AI মডেল</label><input id="edAiModel" placeholder="gemini-2.0-flash"></div>
        </div>
        <label>ডিফল্ট সিস্টেম প্রম্পট (AI কিভাবে উত্তর দেবে)</label>
        <textarea id="edAiSysPrompt" rows="2" placeholder="তুমি একজন সহায়ক এআই সহকারী..."></textarea>
        <button type="submit" class="btn-full">💾 AI API সেটিংস সেভ করুন</button>
      </form>
      <form id="pdfPageAdminForm">
        <h4 style="margin:0 0 10px">❤️ iLovePDF পেজ ও টুলস এডিটর</h4>
        <div class="row2"><div><label>ব্র্যান্ড নাম</label><input id="edPdfBrand"></div><div><label>হিরো শিরোনাম</label><input id="edPdfHeroT"></div></div>
        <label>হিরো বিবরণ</label><textarea id="edPdfHeroS" rows="2"></textarea>
        <button type="submit" class="btn-full" style="margin-bottom:16px">💾 iLovePDF হেডিং সেভ করুন</button>
      </form>
      <form id="pdfToolItemForm" class="app-card">
        <input type="hidden" id="ptIdx" value="-1">
        <div class="row2">
          <div><label>ক্যাটাগরি</label><select id="ptCat"><option value="organize">Organize PDF</option><option value="optimize">Optimize PDF</option><option value="convert">Convert PDF</option><option value="edit">Edit PDF</option><option value="security">PDF Security</option><option value="intelligence">PDF Intelligence</option></select></div>
          <div><label>মোড</label><select id="ptMode"><option value="live">⚡ ব্রাউজার লাইভ</option><option value="ai">🤖 AI API</option><option value="order">📝 দোকানে অর্ডার</option></select></div>
          <div><label>দাম (৳)</label><input id="ptPrice" type="number" min="0" value="0"></div>
          <div><label>অবস্থা</label><select id="ptActive"><option value="true">চালু</option><option value="false">বন্ধ</option></select></div>
        </div>
        <div class="row2"><div><label>শিরোনাম</label><input id="ptTitle" required></div><div><label>আইকন / অক্ষর</label><input id="ptIco" value="📄"></div><div><label>রঙ (Hex)</label><input id="ptBg" value="#EE6C4D"></div></div>
        <label>বিবরণ</label><input id="ptDesc" required>
        <button type="submit" class="btn-sm">PDF টুল সেভ</button> <button type="button" class="light btn-sm" onclick="document.getElementById('ptIdx').value='-1';document.getElementById('pdfToolItemForm').reset()">রিসেট</button>
      </form>
      <div id="edPdfToolsList"></div>`;
    pSubHolder.appendChild(div);

    // Wire Admin Form Events
    document.getElementById('aiCfgAdminForm').onsubmit = async e => {
      e.preventDefault();
      await saveCmsConfigPatch({
        ai_cfg: {
          api_key: document.getElementById('edAiApiKey').value.trim(),
          model: document.getElementById('edAiModel').value.trim() || 'gemini-2.0-flash',
          system_prompt: document.getElementById('edAiSysPrompt').value.trim()
        }
      }, 'Gemini AI API সেটিংস সেভ হয়েছে!');
    };
    document.getElementById('pdfPageAdminForm').onsubmit = async e => {
      e.preventDefault();
      const c = getPdfCfg();
      await saveCmsConfigPatch({
        pdf_cfg: { ...c, brand_txt: document.getElementById('edPdfBrand').value, hero_title: document.getElementById('edPdfHeroT').value, hero_sub: document.getElementById('edPdfHeroS').value }
      }, 'iLovePDF হেডিং সেভ হয়েছে!');
    };
    document.getElementById('pdfToolItemForm').onsubmit = async e => {
      e.preventDefault();
      const c = getPdfCfg(), list = [...c.tools], idx = Number(document.getElementById('ptIdx').value);
      const item = {
        id: idx >= 0 ? list[idx].id : ('custom_' + Date.now()),
        cat: document.getElementById('ptCat').value,
        mode: document.getElementById('ptMode').value,
        price: Number(document.getElementById('ptPrice').value || 0),
        active: document.getElementById('ptActive').value === 'true',
        title: document.getElementById('ptTitle').value.trim(),
        ico: document.getElementById('ptIco').value.trim() || '📄',
        bg: document.getElementById('ptBg').value.trim() || '#EE6C4D',
        desc: document.getElementById('ptDesc').value.trim()
      };
      if (idx >= 0) list[idx] = { ...list[idx], ...item }; else list.push(item);
      document.getElementById('ptIdx').value = '-1';
      document.getElementById('pdfToolItemForm').reset();
      await saveCmsConfigPatch({ pdf_cfg: { ...c, tools: list } }, 'PDF টুল সেভ হয়েছে!');
    };
  }

  // Add pdfstudio/aichat to Service Action Dropdown
  const esAct = document.getElementById('esActionType');
  if (esAct && !esAct.querySelector('option[value="pdfstudio"]')) {
    esAct.add(new Option('iLovePDF স্টুডিও', 'pdfstudio'));
    esAct.add(new Option('আমার এআই চ্যাট', 'aichat'));
  }

  // Wrap openPortalEditorSub & populatePortalCmsEditors
  const _origOpenSub = window.openPortalEditorSub;
  window.openPortalEditorSub = function (sub) {
    const pSub = document.getElementById('psub-aipdf'), pTab = document.getElementById('ptab-aipdf');
    if (sub === 'aipdf') {
      ['portal', 'shop', 'tools', 'backup'].forEach(s => {
        document.getElementById('psub-' + s).classList.add('hidden');
        document.getElementById('ptab-' + s).classList.remove('active');
      });
      if (pSub) pSub.classList.remove('hidden');
      if (pTab) pTab.classList.add('active');
      populateAiPdfEditor();
      return;
    }
    if (pSub) pSub.classList.add('hidden');
    if (pTab) pTab.classList.remove('active');
    _origOpenSub(sub);
  };

  function populateAiPdfEditor() {
    const ai = (typeof siteSettings !== 'undefined' && siteSettings.cms_config?.ai_cfg) ? siteSettings.cms_config.ai_cfg : {};
    const c = getPdfCfg();
    const kEl = document.getElementById('edAiApiKey');
    if (kEl) {
      kEl.value = ai.api_key || '';
      document.getElementById('edAiModel').value = ai.model || 'gemini-2.0-flash';
      document.getElementById('edAiSysPrompt').value = ai.system_prompt || '';
      document.getElementById('edPdfBrand').value = c.brand_txt || 'iLovePDF';
      document.getElementById('edPdfHeroT').value = c.hero_title || '';
      document.getElementById('edPdfHeroS').value = c.hero_sub || '';
      document.getElementById('edPdfToolsList').innerHTML = (c.tools || []).map((t, i) => `
        <div class="app-card"><div class="app-top">
          <div><b>${esc(t.ico)} ${esc(t.title)}</b> <span class="status-chip">${esc(t.mode)}</span> <b>৳${Number(t.price || 0)}</b> <span class="muted">${t.active === false ? '(বন্ধ)' : ''}</span><div class="muted">${esc(t.desc)}</div></div>
          <div style="display:flex;gap:6px"><button type="button" class="light btn-sm" onclick="editPdfToolCfg(${i})">Edit</button><button type="button" class="danger btn-sm" onclick="delPdfToolCfg(${i})">✕</button></div>
        </div></div>`).join('');
    }
  }
  window.editPdfToolCfg = function (i) {
    const t = getPdfCfg().tools[i]; if (!t) return;
    document.getElementById('ptIdx').value = i;
    document.getElementById('ptCat').value = t.cat;
    document.getElementById('ptMode').value = t.mode;
    document.getElementById('ptPrice').value = t.price || 0;
    document.getElementById('ptActive').value = String(t.active !== false);
    document.getElementById('ptTitle').value = t.title;
    document.getElementById('ptIco').value = t.ico;
    document.getElementById('ptBg').value = t.bg;
    document.getElementById('ptDesc').value = t.desc;
  };
  window.delPdfToolCfg = async function (i) {
    const c = getPdfCfg(), list = [...c.tools]; list.splice(i, 1);
    await saveCmsConfigPatch({ pdf_cfg: { ...c, tools: list } }, 'PDF টুল ডিলিট হয়েছে!');
    populateAiPdfEditor();
  };

  const _origPopulate = window.populatePortalCmsEditors;
  if (typeof _origPopulate === 'function') {
    window.populatePortalCmsEditors = function () { _origPopulate(); populateAiPdfEditor(); };
  }
})();