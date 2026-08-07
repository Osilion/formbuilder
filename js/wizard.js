// wizard.js — wizard-logikken for byggeren

let builderLang = localStorage.getItem('ff_lang') || 'no';
let step = 0;                 // 0 = landing/malvalg, 1 = tilpass, 2 = utseende, 3 = last ned
let def = null;               // gjeldende skjemadefinisjon
let previewTimer = null;

const $ = sel => document.querySelector(sel);
const ui = key => pick(UI[key], builderLang);

// ── Etikett-hjelpere ────────────────────────────────────────────────────
// Nye felter lagres som {'*': tekst} (samme tekst på alle språk).
// Malfelter beholder oversettelsene; redigering skriver til gjeldende byggespråk.
function getLabel(obj) { return pick(obj, builderLang); }
function setLabel(obj, text) {
    const keys = Object.keys(obj);
    if (keys.length === 1 && keys[0] === '*') obj['*'] = text;
    else obj[builderLang] = text;
}

function save() {
    localStorage.setItem('ff_draft', JSON.stringify({ def, step }));
}
function loadDraft() {
    try {
        const d = JSON.parse(localStorage.getItem('ff_draft'));
        if (d && d.def && d.def.sections) { def = d.def; step = d.step || 1; return true; }
    } catch (e) {}
    return false;
}

// ── Hovedrendering ──────────────────────────────────────────────────────
function renderApp() {
    renderHeader();
    if (step === 0) renderLanding();
    else renderWizard();
    save();
}

function renderHeader() {
    let flags = '';
    LANGS.forEach(l => {
        flags += `<button class="hflag ${l.code === builderLang ? 'active' : ''}" data-blang="${l.code}" title="${l.name}">${FLAG_SVG[l.code]}</button>`;
    });
    $('#hdr').innerHTML = `
        <div class="hdr-inner">
            <div class="brand" onclick="goHome()">📋 <b>${ui('appName')}</b><span class="brand-free">100% ${ui('feature1t').split(' ').pop()}</span></div>
            <div class="hflags">${flags}</div>
        </div>`;
    document.querySelectorAll('[data-blang]').forEach(b => {
        b.onclick = () => { builderLang = b.getAttribute('data-blang'); localStorage.setItem('ff_lang', builderLang); renderApp(); };
    });
}

function goHome() { step = 0; renderApp(); window.scrollTo(0, 0); }

// ── Landing + malvalg (steg 0/1 kombinert visuelt) ──────────────────────
function renderLanding() {
    let tpls = '';
    TEMPLATES.forEach(t => {
        tpls += `
        <div class="tpl-card" data-tpl="${t.id}">
            <div class="tpl-icon" style="background:${t.color}18;border-color:${t.color}55">${t.icon}</div>
            <div class="tpl-name">${pick(t.name, builderLang)}</div>
            <div class="tpl-desc">${pick(t.desc, builderLang)}</div>
        </div>`;
    });
    tpls += `
        <div class="tpl-card tpl-blank" data-tpl="__blank">
            <div class="tpl-icon">✨</div>
            <div class="tpl-name">${ui('blankForm')}</div>
            <div class="tpl-desc">${ui('blankFormX')}</div>
        </div>`;

    $('#app').innerHTML = `
        <section class="hero">
            <h1>${ui('heroTitle')}</h1>
            <p>${ui('heroText')}</p>
            <div class="features">
                <div class="feat"><div class="feat-i">🆓</div><b>${ui('feature1t')}</b><span>${ui('feature1x')}</span></div>
                <div class="feat"><div class="feat-i">🌍</div><b>${ui('feature2t')}</b><span>${ui('feature2x')}</span></div>
                <div class="feat"><div class="feat-i">📄</div><b>${ui('feature3t')}</b><span>${ui('feature3x')}</span></div>
            </div>
            <button class="cta" onclick="document.getElementById('templates').scrollIntoView({behavior:'smooth'})">${ui('heroCta')} ↓</button>
        </section>
        <section id="templates" class="tpl-section">
            <h2>1&nbsp;·&nbsp;${ui('step1')}</h2>
            <div class="tpl-grid">${tpls}</div>
            <div class="tip-box"><b>💡 ${ui('tipTitle')}</b><br>${ui('tipText')}</div>
        </section>`;

    document.querySelectorAll('[data-tpl]').forEach(c => {
        c.onclick = () => {
            const id = c.getAttribute('data-tpl');
            def = id === '__blank' ? blankDef(builderLang) : templateToDef(TEMPLATES.find(t => t.id === id), builderLang);
            step = 1;
            renderApp();
            window.scrollTo(0, 0);
        };
    });
}

// ── Wizard-steg 1-3 ─────────────────────────────────────────────────────
function renderWizard() {
    const steps = [ui('step1'), ui('step2'), ui('step3'), ui('step4')];
    let bar = '';
    steps.forEach((s, i) => {
        const cls = i < step ? 'done' : (i === step ? 'active' : '');
        bar += `<div class="wstep ${cls}" ${i < step || (i === 0) ? `data-goto="${i}"` : ''}><span class="wnum">${i + 1}</span> ${s}</div>`;
    });

    let body = '';
    if (step === 1) body = editorHtml();
    else if (step === 2) body = appearanceHtml();
    else body = downloadHtml();

    const showPreview = step === 1 || step === 2;
    const showPalette = step === 1;
    $('#app').innerHTML = `
        <div class="wiz">
            <div class="wbar">${bar}</div>
            <div class="wlayout ${showPalette ? 'three-pane' : (showPreview ? 'two-pane' : '')}">
                ${showPalette ? `<div class="wpalette">${paletteHtml()}</div>` : ''}
                <div class="wmain">${body}
                    <div class="wnav">
                        <button class="btn-nav back" id="wback">← ${ui('back')}</button>
                        ${step < 3 ? `<button class="btn-nav next" id="wnext">${ui('next')} →</button>` : ''}
                    </div>
                </div>
                ${showPreview ? `<div class="wpreview"><div class="pv-label">👁 ${ui('livePreview')}</div><iframe id="pv"></iframe></div>` : ''}
            </div>
        </div>`;
    if (showPalette) {
        document.querySelectorAll('[data-pal]').forEach(b => {
            b.onclick = () => addFieldFromPalette(b.getAttribute('data-pal'));
        });
    }

    document.querySelectorAll('[data-goto]').forEach(el => {
        el.onclick = () => { step = parseInt(el.getAttribute('data-goto'), 10); renderApp(); };
    });
    $('#wback').onclick = () => { step = Math.max(0, step - 1); renderApp(); window.scrollTo(0, 0); };
    const nx = $('#wnext');
    if (nx) nx.onclick = () => { step++; renderApp(); window.scrollTo(0, 0); };

    if (step === 1) bindEditor();
    if (step === 2) bindAppearance();
    if (step === 3) bindDownload();
    if (showPreview) refreshPreview(true);
}

function refreshPreview(now) {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(() => {
        const pv = $('#pv');
        if (pv) pv.srcdoc = buildExportHTML(def, { lang: builderLang, values: {} });
    }, now ? 0 : 450);
}

// ── Steg 1: innholdseditor ──────────────────────────────────────────────
const FIELD_TYPES = ['text', 'email', 'tel', 'date', 'number', 'textarea', 'select', 'radio', 'checkbox', 'yesno', 'photos', 'persons', 'signatures', 'info'];
const FT_KEY = { text: 'ftText', email: 'ftEmail', tel: 'ftTel', date: 'ftDate', number: 'ftNumber', textarea: 'ftTextarea', select: 'ftSelect', radio: 'ftRadio', checkbox: 'ftCheckbox', yesno: 'ftYesno', photos: 'ftPhotos', persons: 'ftPersons', signatures: 'ftSignatures', info: 'ftInfo' };
const HAS_OPTIONS = { select: 1, radio: 1, checkbox: 1 };
const FULL_SPAN = { info: 1, photos: 1, textarea: 1, persons: 1, signatures: 1 };

// Palett i venstre sidebar — klikk på en type for å legge den til
const FT_ICON = { text: '📝', email: '✉️', tel: '📞', date: '📅', number: '🔢', textarea: '📄', select: '▼', radio: '⦿', checkbox: '☑', yesno: '✅', photos: '📷', persons: '👥', signatures: '✍️', info: 'ℹ️' };
const PALETTE_CATS = [
    { key: 'catInput',  types: ['text', 'textarea', 'number', 'email', 'tel', 'date'] },
    { key: 'catChoice', types: ['select', 'radio', 'checkbox', 'yesno'] },
    { key: 'catMedia',  types: ['photos'] },
    { key: 'catPeople', types: ['persons', 'signatures'] },
    { key: 'catLayout', types: ['info'] }
];
let activeSec = 0;

function paletteHtml() {
    let h = `<div class="pal-hint">💡 ${ui('paletteHint')}</div>`;
    PALETTE_CATS.forEach(cat => {
        h += `<div class="pal-cat">${ui(cat.key)}</div><div class="pal-items">`;
        cat.types.forEach(t => {
            h += `<button class="pal-item" data-pal="${t}"><span class="pal-icon">${FT_ICON[t]}</span><span>${ui(FT_KEY[t])}</span></button>`;
        });
        h += `</div>`;
    });
    return h;
}

function newFieldOfType(type) {
    const f = { id: newId('f'), type, label: { '*': '' }, required: false, span: FULL_SPAN[type] ? 3 : 1 };
    if (HAS_OPTIONS[type]) f.options = [{ '*': '' }];
    return f;
}

function addFieldFromPalette(type) {
    if (!def.sections.length) {
        def.sections.push({ id: newId('s'), title: { '*': '' }, fields: [] });
    }
    if (activeSec >= def.sections.length) activeSec = def.sections.length - 1;
    const sec = def.sections[activeSec];
    sec.fields.push(newFieldOfType(type));
    renderApp();
    // Fokuser etiketten på det nye feltet
    const key = activeSec + ':' + (sec.fields.length - 1);
    const inp = document.querySelector(`[data-flabel="${key}"]`);
    if (inp) { inp.scrollIntoView({ behavior: 'smooth', block: 'center' }); inp.focus(); }
}

function editorHtml() {
    let h = `<h2>2 · ${ui('step2')}</h2><p class="hint">${ui('translationsHint')}</p>`;
    if (activeSec >= def.sections.length) activeSec = Math.max(0, def.sections.length - 1);
    def.sections.forEach((s, si) => {
        h += `<div class="ed-section${si === activeSec ? ' active' : ''}" data-sec="${si}">
            <div class="ed-sec-head">
                <input class="ed-sec-title" data-sectitle="${si}" value="${escAttr(getLabel(s.title))}" placeholder="${ui('sectionTitle')}">
                <div class="ed-tools">
                    <button data-secup="${si}" title="↑">↑</button>
                    <button data-secdown="${si}" title="↓">↓</button>
                    <button class="danger" data-secdel="${si}" title="${ui('remove')}">🗑</button>
                </div>
            </div>`;
        s.fields.forEach((f, fi) => {
            const key = si + ':' + fi;
            let typeOpts = '';
            FIELD_TYPES.forEach(t => { typeOpts += `<option value="${t}" ${f.type === t ? 'selected' : ''}>${ui(FT_KEY[t])}</option>`; });
            h += `<div class="ed-field">
                <div class="ed-frow">
                    <input class="ed-flabel" data-flabel="${key}" value="${escAttr(getLabel(f.label))}" placeholder="${ui('fieldLabel')}">
                    <select data-ftype="${key}">${typeOpts}</select>
                </div>
                <div class="ed-frow2">
                    <label class="mini"><input type="checkbox" data-freq="${key}" ${f.required ? 'checked' : ''}> ${ui('required')}</label>
                    <label class="mini">${ui('widthLabel')}:
                        <select data-fspan="${key}">
                            <option value="1" ${f.span === 1 ? 'selected' : ''}>${ui('widthThird')}</option>
                            <option value="2" ${f.span === 2 ? 'selected' : ''}>${ui('widthHalf')}</option>
                            <option value="3" ${f.span === 3 ? 'selected' : ''}>${ui('widthFull')}</option>
                        </select>
                    </label>
                    <span class="spacer"></span>
                    <button data-ftrans="${key}" title="${ui('translations')}">🌐</button>
                    <button data-fup="${key}">↑</button>
                    <button data-fdown="${key}">↓</button>
                    <button class="danger" data-fdel="${key}">🗑</button>
                </div>
                ${HAS_OPTIONS[f.type] ? `<textarea class="ed-opts" data-fopts="${key}" placeholder="${ui('options')}">${escHtml((f.options || []).map(o => pick(o, builderLang)).join('\n'))}</textarea>` : ''}
                <div class="ed-trans" data-transpanel="${key}" style="display:none">${transPanelHtml(f, key)}</div>
            </div>`;
        });
        h += `<button class="ed-add" data-addfield="${si}">${ui('addField')}</button></div>`;
    });
    h += `<button class="ed-add ed-add-sec" id="addsec">${ui('addSection')}</button>`;
    return h;
}

function transPanelHtml(f, key) {
    let h = `<div class="trans-title">🌐 ${ui('translations')} — ${ui('fieldLabel')}</div>`;
    LANGS.forEach(l => {
        h += `<div class="trans-row">${FLAG_SVG[l.code]}<input data-translang="${key}:${l.code}" value="${escAttr(typeof f.label === 'string' ? f.label : (f.label[l.code] || f.label['*'] || ''))}" placeholder="${l.name}"></div>`;
    });
    return h;
}

function escAttr(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
function escHtml(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

function fld(key) {
    const p = key.split(':');
    return def.sections[+p[0]].fields[+p[1]];
}

function bindEditor() {
    const rerender = () => { renderApp(); };
    // Klikk i en seksjon gjør den aktiv — palettklikk legger felter der
    document.querySelectorAll('.ed-section').forEach(el => {
        el.addEventListener('click', () => {
            const si = +el.getAttribute('data-sec');
            if (si !== activeSec) {
                activeSec = si;
                document.querySelectorAll('.ed-section').forEach(s =>
                    s.classList.toggle('active', +s.getAttribute('data-sec') === activeSec));
            }
        }, true);
    });
    document.querySelectorAll('[data-sectitle]').forEach(el => {
        el.oninput = () => { setLabel(def.sections[+el.getAttribute('data-sectitle')].title, el.value); save(); refreshPreview(); };
    });
    document.querySelectorAll('[data-flabel]').forEach(el => {
        el.oninput = () => { setLabel(fld(el.getAttribute('data-flabel')).label, el.value); save(); refreshPreview(); };
    });
    document.querySelectorAll('[data-ftype]').forEach(el => {
        el.onchange = () => {
            const f = fld(el.getAttribute('data-ftype'));
            f.type = el.value;
            if (HAS_OPTIONS[f.type] && !f.options) f.options = [{ '*': '' }];
            if (['info', 'photos', 'textarea', 'persons', 'signatures'].includes(f.type)) f.span = 3;
            rerender();
        };
    });
    document.querySelectorAll('[data-freq]').forEach(el => {
        el.onchange = () => { fld(el.getAttribute('data-freq')).required = el.checked; save(); refreshPreview(); };
    });
    document.querySelectorAll('[data-fspan]').forEach(el => {
        el.onchange = () => { fld(el.getAttribute('data-fspan')).span = +el.value; save(); refreshPreview(); };
    });
    document.querySelectorAll('[data-fopts]').forEach(el => {
        el.oninput = () => {
            const f = fld(el.getAttribute('data-fopts'));
            const old = f.options || [];
            f.options = el.value.split('\n').filter(x => x.trim()).map(line => {
                const hit = old.find(o => pick(o, builderLang) === line.trim());
                return hit || { '*': line.trim() };
            });
            save(); refreshPreview();
        };
    });
    document.querySelectorAll('[data-ftrans]').forEach(el => {
        el.onclick = () => {
            const p = document.querySelector(`[data-transpanel="${el.getAttribute('data-ftrans')}"]`);
            p.style.display = p.style.display === 'none' ? 'block' : 'none';
        };
    });
    document.querySelectorAll('[data-translang]').forEach(el => {
        el.oninput = () => {
            const parts = el.getAttribute('data-translang').split(':');
            const f = fld(parts[0] + ':' + parts[1]);
            if (typeof f.label === 'string') f.label = { '*': f.label };
            delete f.label['*'];
            f.label[parts[2]] = el.value;
            const main = document.querySelector(`[data-flabel="${parts[0]}:${parts[1]}"]`);
            if (main && parts[2] === builderLang) main.value = el.value;
            save(); refreshPreview();
        };
    });
    document.querySelectorAll('[data-fup]').forEach(el => {
        el.onclick = () => { moveField(el.getAttribute('data-fup'), -1); rerender(); };
    });
    document.querySelectorAll('[data-fdown]').forEach(el => {
        el.onclick = () => { moveField(el.getAttribute('data-fdown'), 1); rerender(); };
    });
    document.querySelectorAll('[data-fdel]').forEach(el => {
        el.onclick = () => {
            const p = el.getAttribute('data-fdel').split(':');
            def.sections[+p[0]].fields.splice(+p[1], 1);
            rerender();
        };
    });
    document.querySelectorAll('[data-addfield]').forEach(el => {
        el.onclick = () => {
            def.sections[+el.getAttribute('data-addfield')].fields.push({ id: newId('f'), type: 'text', label: { '*': '' }, required: false, span: 1 });
            rerender();
        };
    });
    document.querySelectorAll('[data-secup]').forEach(el => {
        el.onclick = () => { moveSection(+el.getAttribute('data-secup'), -1); rerender(); };
    });
    document.querySelectorAll('[data-secdown]').forEach(el => {
        el.onclick = () => { moveSection(+el.getAttribute('data-secdown'), 1); rerender(); };
    });
    document.querySelectorAll('[data-secdel]').forEach(el => {
        el.onclick = () => { def.sections.splice(+el.getAttribute('data-secdel'), 1); rerender(); };
    });
    $('#addsec').onclick = () => {
        def.sections.push({ id: newId('s'), title: { '*': '' }, fields: [{ id: newId('f'), type: 'text', label: { '*': '' }, required: false, span: 1 }] });
        rerender();
    };
}

function moveField(key, dir) {
    const p = key.split(':'), si = +p[0], fi = +p[1];
    const arr = def.sections[si].fields, ni = fi + dir;
    if (ni < 0 || ni >= arr.length) return;
    [arr[fi], arr[ni]] = [arr[ni], arr[fi]];
}
function moveSection(si, dir) {
    const ni = si + dir;
    if (ni < 0 || ni >= def.sections.length) return;
    [def.sections[si], def.sections[ni]] = [def.sections[ni], def.sections[si]];
}

// ── Steg 2: utseende ────────────────────────────────────────────────────
const COLOR_PRESETS = ['#f06c09', '#1565c0', '#2e7d32', '#c62828', '#00695c', '#4527a0', '#37474f', '#ad1457'];

function appearanceHtml() {
    let swatches = '';
    COLOR_PRESETS.forEach(c => {
        swatches += `<button class="swatch ${def.color === c ? 'active' : ''}" data-color="${c}" style="background:${c}"></button>`;
    });
    let langOpts = '';
    LANGS.forEach(l => { langOpts += `<option value="${l.code}" ${def.defaultLang === l.code ? 'selected' : ''}>${l.name}</option>`; });
    return `<h2>3 · ${ui('step3')}</h2>
        <div class="ap-group"><label>${ui('formTitle')}</label>
            <input id="ap-title" value="${escAttr(getLabel(def.title))}"></div>
        <div class="ap-group"><label>${ui('formSubtitle')}</label>
            <input id="ap-subtitle" value="${escAttr(getLabel(def.subtitle))}"></div>
        <div class="ap-group"><label>${ui('logo')}</label>
            <div class="logo-row">
                ${def.logo ? `<img src="${def.logo}" class="logo-thumb">` : ''}
                <button class="ed-add" id="ap-logobtn">${ui('uploadLogo')}</button>
                ${def.logo ? `<button class="ed-add danger" id="ap-logorm">${ui('removeLogo')}</button>` : ''}
                <input type="file" id="ap-logofile" accept="image/*" style="display:none">
            </div></div>
        <div class="ap-group"><label>${ui('headerColor')}</label>
            <div class="swatches">${swatches}<input type="color" id="ap-custcolor" value="${def.color}" title="Custom"></div></div>
        <div class="ap-group"><label>${ui('defaultLang')}</label>
            <select id="ap-deflang">${langOpts}</select></div>`;
}

function bindAppearance() {
    $('#ap-title').oninput = e => { setLabel(def.title, e.target.value); save(); refreshPreview(); };
    $('#ap-subtitle').oninput = e => { setLabel(def.subtitle, e.target.value); save(); refreshPreview(); };
    $('#ap-logobtn').onclick = () => $('#ap-logofile').click();
    $('#ap-logofile').onchange = e => {
        const file = e.target.files[0];
        if (!file) return;
        const r = new FileReader();
        r.onload = () => {
            const img = new Image();
            img.onload = () => {
                const max = 400;
                let w = img.width, h = img.height;
                if (w > max || h > max) { const k = max / Math.max(w, h); w = Math.round(w * k); h = Math.round(h * k); }
                const c = document.createElement('canvas'); c.width = w; c.height = h;
                c.getContext('2d').drawImage(img, 0, 0, w, h);
                def.logo = c.toDataURL('image/png');
                renderApp();
            };
            img.src = r.result;
        };
        r.readAsDataURL(file);
    };
    const rm = $('#ap-logorm');
    if (rm) rm.onclick = () => { def.logo = ''; renderApp(); };
    document.querySelectorAll('[data-color]').forEach(b => {
        b.onclick = () => { def.color = b.getAttribute('data-color'); renderApp(); };
    });
    $('#ap-custcolor').oninput = e => { def.color = e.target.value; save(); refreshPreview(); };
    $('#ap-deflang').onchange = e => { def.defaultLang = e.target.value; save(); refreshPreview(); };
}

// ── Steg 3: last ned ────────────────────────────────────────────────────
function downloadHtml() {
    return `<div class="dl-box">
        <h2>${ui('downloadTitle')}</h2>
        <p>${ui('downloadText')}</p>
        <button class="cta" id="dl-btn">${ui('downloadHtml')}</button>
        <div class="share-box">
            <button class="share-btn" id="share-btn">${ui('shareLink')}</button>
            <input type="text" id="share-url" readonly style="display:none">
            <p class="share-hint">${ui('shareLinkHint')}</p>
        </div>
        <div class="dl-links">
            <a href="#" id="dl-preview">${ui('openPreview')}</a> ·
            <a href="#" id="dl-restart">${ui('startOver')}</a>
        </div>
        <div class="tip-box" style="margin-top:24px"><b>💡 ${ui('tipTitle')}</b><br>${ui('tipText')}</div>
    </div>`;
}

function slugify(s) {
    return (s || 'skjema').toLowerCase().replace(/[^a-z0-9æøåäöüńłżź]+/gi, '-').replace(/^-+|-+$/g, '') || 'skjema';
}

function bindDownload() {
    $('#dl-btn').onclick = () => {
        const html = buildExportHTML(def);
        const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = slugify(getLabel(def.title)) + '.html';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };
    $('#share-btn').onclick = async () => {
        const hash = await defToHash(def);
        const base = location.origin + location.pathname.replace(/index\.html?$/i, '');
        const url = base + 'skjema.html#' + hash;
        const inp = $('#share-url');
        inp.value = url;
        inp.style.display = 'block';
        let ok = false;
        try { await navigator.clipboard.writeText(url); ok = true; } catch (e) {}
        if (!ok) { inp.select(); try { ok = document.execCommand('copy'); } catch (e) {} }
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = ok ? '✓ ' + ui('copied') : url.length > 80 ? url.slice(0, 80) + '…' : url;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    };
    $('#dl-preview').onclick = e => {
        e.preventDefault();
        const blob = new Blob([buildExportHTML(def)], { type: 'text/html;charset=utf-8' });
        window.open(URL.createObjectURL(blob), '_blank');
    };
    $('#dl-restart').onclick = e => {
        e.preventDefault();
        localStorage.removeItem('ff_draft');
        def = null; step = 0;
        renderApp();
        window.scrollTo(0, 0);
    };
}

// ── Init ────────────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
    if (loadDraft()) {
        renderApp();
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = '✓ ' + ui('draftRestored');
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3500);
    } else {
        renderApp();
    }
});
