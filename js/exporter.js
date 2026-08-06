// exporter.js — genererer en frittstående HTML-fil av skjemadefinisjonen.
// Filen inneholder alt: 6 språk, bildeopplasting, "lagre utfylt kopi" og PDF-nedlasting.

// CSS som bakes inn i eksportert skjema (basert på stilen i satema/witron-skjemaene)
const EXPORT_CSS = `
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: Arial, Helvetica, sans-serif; background: #f0f0f0; color: #333; }
.container { max-width: 850px; margin: 15px auto; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.12); border-radius: 12px; }
.langbar { display: flex; align-items: center; gap: 6px; justify-content: flex-end; max-width: 850px; margin: 10px auto 0; padding: 0 4px; flex-wrap: wrap; }
.langbar .note { font-size: 11px; color: #777; margin-right: auto; }
.langbtn { display: inline-flex; align-items: center; gap: 5px; padding: 4px 8px; border: 1px solid #ccc; border-radius: 6px; background: #fff; cursor: pointer; font-size: 11px; font-weight: 600; color: #555; }
.langbtn svg { display: block; border-radius: 2px; }
.langbtn:hover { border-color: var(--accent); }
.langbtn.active { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); box-shadow: 0 0 0 2px var(--accent-glow); }
.header { background: var(--accent); color: #fff; padding: 20px 25px; min-height: 70px; display: grid; grid-template-columns: 1fr 2fr 1fr; align-items: center; gap: 15px; border-radius: 12px 12px 0 0; }
.header-left img { max-height: 60px; max-width: 160px; background: #fff; border-radius: 6px; padding: 4px; }
.header-center { text-align: center; }
.header h1 { font-size: 22px; font-weight: 700; letter-spacing: -.4px; line-height: 1.2; text-shadow: 0 1px 2px rgba(0,0,0,.2); }
.header .subtitle { font-size: 14px; margin-top: 3px; opacity: .92; font-weight: 500; }
.header-right { text-align: right; font-size: 12px; opacity: .9; }
.form-content { padding: 18px; }
.section { margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid #e0e0e0; }
.section:last-of-type { border-bottom: none; }
.section-title { font-size: 14px; font-weight: 600; color: var(--accent); margin-bottom: 10px; padding-bottom: 5px; border-bottom: 2px solid var(--accent); }
.fgrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.fg { grid-column: span 1; min-width: 0; }
.fg.sp2 { grid-column: span 2; }
.fg.sp3 { grid-column: span 3; }
@media (max-width: 620px) { .fgrid { grid-template-columns: 1fr; } .fg, .fg.sp2, .fg.sp3 { grid-column: span 1; } }
label.flabel { display: block; margin-bottom: 3px; font-weight: 500; color: #444; font-size: 12px; }
.req { color: #e74c3c; }
input[type=text], input[type=email], input[type=tel], input[type=date], input[type=number], textarea, select {
  width: 100%; padding: 6px 10px; border: 1px solid #ccc; border-radius: 6px; font-size: 13px;
  font-family: Arial, Helvetica, sans-serif; transition: all .2s; background: #fff; }
input[type=text], input[type=email], input[type=tel], input[type=date], input[type=number], select { height: 36px; }
textarea { min-height: 64px; resize: vertical; line-height: 1.4; }
input:focus, textarea:focus, select:focus { outline: none; border-color: #2196f3; box-shadow: 0 0 0 2px rgba(33,150,243,.2); }
.invalid { border-color: #e74c3c !important; box-shadow: 0 0 0 2px rgba(231,76,60,.18) !important; }
.optwrap { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 4px; }
.optwrap.single-col { grid-template-columns: 1fr; }
@media (max-width: 620px) { .optwrap { grid-template-columns: 1fr; } }
.opt { display: flex; align-items: center; gap: 8px; padding: 5px 10px; border: 1px solid #ccc; border-radius: 6px; background: #fff; cursor: pointer; min-height: 36px; transition: all .2s; }
.opt:hover { background: var(--accent-soft); border-color: var(--accent); }
.opt input { width: 18px; height: 18px; margin: 0; cursor: pointer; accent-color: var(--accent); flex-shrink: 0; }
.opt span { font-size: 13px; line-height: 1.25; }
.opt.checked { background: var(--accent-soft); border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-glow); }
.opt.checked span { font-weight: 600; color: var(--accent); }
.yn { display: flex; gap: 10px; margin-top: 4px; }
.yn .opt { padding: 5px 16px; }
.info-text { font-size: 13px; color: #555; background: #f7f7f7; border-left: 3px solid var(--accent); padding: 8px 12px; border-radius: 4px; line-height: 1.45; }
.rows { display: flex; flex-direction: column; gap: 8px; margin-bottom: 8px; margin-top: 4px; }
.prow { display: grid; grid-template-columns: 1fr 1fr 34px; gap: 8px; align-items: center; }
@media (max-width: 620px) { .prow { grid-template-columns: 1fr 1fr 34px; } }
.srow { border: 1px solid #e3e5e8; border-radius: 8px; padding: 10px; background: #fcfcfd; }
.srow-top { display: grid; grid-template-columns: 1fr 150px 34px; gap: 8px; margin-bottom: 8px; }
@media (max-width: 620px) { .srow-top { grid-template-columns: 1fr; } }
.row-rm { background: #fdf2f2; color: #c62828; border: 1px solid #f2c7c7; border-radius: 6px; height: 34px; cursor: pointer; font-size: 13px; }
.row-rm:hover { background: #fbe0e0; }
.row-rm-ph { display: inline-block; }
.row-add { background: #fff; color: var(--accent); border: 1px dashed var(--accent); border-radius: 6px; padding: 7px 15px; font-size: 13px; font-weight: 500; cursor: pointer; }
.row-add:hover { background: var(--accent-soft); }
.sigbox { background: #fff; border: 1px dashed #b8bdc4; border-radius: 6px; display: inline-block; max-width: 100%; }
canvas.sigpad { touch-action: none; display: block; border-radius: 6px 6px 0 0; background: #fff; cursor: crosshair; width: 300px; max-width: 100%; height: 90px; }
.sigmeta { display: flex; justify-content: space-between; align-items: center; font-size: 10.5px; color: #999; padding: 2px 8px; border-top: 1px solid #eee; }
.sigclear { border: none; background: none; color: #c62828; cursor: pointer; font-size: 10.5px; padding: 2px; }
.photos-zone { border: 2px dashed #ccc; border-radius: 8px; padding: 14px; text-align: center; }
.photos-zone.hasphotos { text-align: left; }
.photo-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 10px; margin-bottom: 10px; }
.photo-item { position: relative; border: 1px solid #ddd; border-radius: 6px; overflow: hidden; background: #fafafa; }
.photo-item img { width: 100%; height: 110px; object-fit: cover; display: block; }
.photo-item .rm { position: absolute; top: 4px; right: 4px; background: rgba(0,0,0,.6); color: #fff; border: none; border-radius: 4px; font-size: 10px; padding: 2px 7px; cursor: pointer; }
.addphoto-btn { background: var(--accent); color: #fff; border: none; border-radius: 6px; padding: 8px 16px; font-size: 13px; font-weight: 500; cursor: pointer; }
.addphoto-btn:hover { filter: brightness(.92); }
.form-actions { margin-top: 16px; padding-top: 14px; border-top: 1px solid #ddd; display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
.btn { padding: 10px 20px; border: none; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 500; transition: all .2s; }
.btn:hover { transform: translateY(-1px); box-shadow: 0 2px 4px rgba(0,0,0,.15); }
.btn-primary { background: var(--accent); color: #fff; }
.btn-save { background: #2e7d32; color: #fff; }
.btn-reset { background: #f44336; color: #fff; }
.save-hint { text-align: center; font-size: 11px; color: #888; margin-top: 8px; }
.gerr { display: none; color: #e74c3c; font-size: 12px; font-weight: 500; background: #fdf2f2; padding: 8px 12px; border-radius: 4px; border-left: 3px solid #e74c3c; margin-top: 10px; text-align: center; }
.footer-credit { text-align: center; font-size: 11px; color: #aaa; padding: 12px 0 24px; }
.footer-credit a { color: #888; }
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.5); display: none; justify-content: center; align-items: center; z-index: 1000; }
.modal { background: #fff; border-radius: 10px; padding: 22px; max-width: 340px; text-align: center; box-shadow: 0 8px 30px rgba(0,0,0,.25); margin: 0 16px; }
.modal p { font-size: 14px; margin-bottom: 16px; }
.modal .btns { display: flex; gap: 10px; justify-content: center; }

/* ── Mobiloptimalisering ───────────────────────────────────────────── */
@media (max-width: 620px) {
  body { background: #fff; }
  .container { margin: 0; border-radius: 0; box-shadow: none; }
  .header { grid-template-columns: 1fr; text-align: center; gap: 8px; padding: 16px 14px; border-radius: 0; }
  .header-left img { display: block; margin: 0 auto; }
  .header-right { text-align: center; }
  .form-content { padding: 12px; }
  .langbar { justify-content: center; margin: 8px auto 0; padding: 0 8px; gap: 8px; }
  .langbar .note { width: 100%; text-align: center; margin: 0 0 2px; }
  .langbtn { padding: 8px 11px; font-size: 12px; }
  /* 16px hindrer at iOS zoomer inn når feltet får fokus */
  input[type=text], input[type=email], input[type=tel], input[type=date], input[type=number], textarea, select { font-size: 16px; }
  input[type=text], input[type=email], input[type=tel], input[type=date], input[type=number], select { height: 44px; }
  textarea { min-height: 84px; }
  label.flabel { font-size: 13px; margin-bottom: 4px; }
  .section-title { font-size: 15px; }
  .opt { min-height: 46px; padding: 8px 12px; }
  .opt span { font-size: 15px; }
  .opt input { width: 21px; height: 21px; }
  .yn { flex-direction: row; }
  .yn .opt { flex: 1; justify-content: center; }
  .form-actions { flex-direction: column; }
  .btn { width: 100%; padding: 14px; font-size: 15px; }
  .addphoto-btn, .row-add { width: 100%; padding: 12px; font-size: 15px; }
  .row-rm { height: 44px; min-width: 44px; }
  .prow { grid-template-columns: 1fr 44px; }
  .prow input:first-child { grid-column: 1 / -1; }
  .srow-top { grid-template-columns: 1fr; }
  .srow-top .row-rm { width: 100%; }
  .sigbox { display: block; }
  canvas.sigpad { width: 100%; height: 110px; }
  .sigmeta { padding: 6px 10px; }
  .sigclear { font-size: 12px; padding: 6px; }
  .photo-grid { grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); }
  .modal .btns { flex-direction: column; }
  .modal .btn { width: 100%; }
}
`;

// ── Runtime som kjører inne i den eksporterte filen ─────────────────────
// Injiseres som (function(){...})() via toString() — ingen escaping nødvendig.
function __FF_RUNTIME__() {
    var bundle = JSON.parse(document.getElementById('ff-def').textContent);
    var stateEl = document.getElementById('ff-state');
    var state = JSON.parse(stateEl.textContent);
    var def = bundle.def, RT = bundle.rt, FLAGS = bundle.flags, LANGS = bundle.langs;
    var lang = state.lang || def.defaultLang || 'no';

    function pick(obj) {
        if (!obj) return '';
        if (typeof obj === 'string') return obj;
        return obj[lang] || obj[def.defaultLang] || obj['*'] || Object.values(obj)[0] || '';
    }
    function rt(key) { return pick(RT[key]); }
    function esc(s) {
        return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    function val(id) { return state.values[id]; }

    function optionHtml(f, i, type, checked) {
        var name = f.id, inputType = (type === 'checkbox') ? 'checkbox' : 'radio';
        var label = pick(f.options[i]);
        return '<label class="opt' + (checked ? ' checked' : '') + '"><input type="' + inputType + '" name="' + name + '" data-fid="' + f.id + '" data-idx="' + i + '"' + (checked ? ' checked' : '') + '><span>' + esc(label) + '</span></label>';
    }

    function fieldHtml(f) {
        var v = val(f.id);
        var req = f.required ? ' <span class="req">*</span>' : '';
        var lbl = '<label class="flabel">' + esc(pick(f.label)) + req + '</label>';
        var h = '<div class="fg sp' + (f.span || 1) + '" data-fwrap="' + f.id + '">';
        switch (f.type) {
            case 'textarea':
                h += lbl + '<textarea data-fid="' + f.id + '"' + (f.required ? ' data-req="1"' : '') + '>' + esc(v || '') + '</textarea>'; break;
            case 'select':
                h += lbl + '<select data-fid="' + f.id + '"' + (f.required ? ' data-req="1"' : '') + '><option value="">' + esc(rt('selectPlaceholder')) + '</option>';
                (f.options || []).forEach(function (o, i) {
                    h += '<option value="' + i + '"' + (String(v) === String(i) ? ' selected' : '') + '>' + esc(pick(o)) + '</option>';
                });
                h += '</select>'; break;
            case 'radio':
                h += lbl + '<div class="optwrap"' + (f.required ? ' data-reqgroup="' + f.id + '"' : '') + '>';
                (f.options || []).forEach(function (o, i) { h += optionHtml(f, i, 'radio', String(v) === String(i)); });
                h += '</div>'; break;
            case 'checkbox':
                var arr = Array.isArray(v) ? v : [];
                h += lbl + '<div class="optwrap"' + (f.required ? ' data-reqgroup="' + f.id + '"' : '') + '>';
                (f.options || []).forEach(function (o, i) { h += optionHtml(f, i, 'checkbox', arr.indexOf(i) !== -1); });
                h += '</div>'; break;
            case 'yesno':
                h += lbl + '<div class="yn"' + (f.required ? ' data-reqgroup="' + f.id + '"' : '') + '>';
                h += '<label class="opt' + (v === 'yes' ? ' checked' : '') + '"><input type="radio" name="' + f.id + '" data-fid="' + f.id + '" data-yn="yes"' + (v === 'yes' ? ' checked' : '') + '><span>' + esc(rt('yes')) + '</span></label>';
                h += '<label class="opt' + (v === 'no' ? ' checked' : '') + '"><input type="radio" name="' + f.id + '" data-fid="' + f.id + '" data-yn="no"' + (v === 'no' ? ' checked' : '') + '><span>' + esc(rt('no_')) + '</span></label>';
                h += '</div>'; break;
            case 'persons': {
                var prows = (Array.isArray(v) && v.length) ? v : [{}];
                h += lbl + '<div class="rows">';
                prows.forEach(function (r, i) {
                    h += '<div class="prow">';
                    h += '<input type="text" data-pin="' + f.id + ':' + i + ':name" placeholder="' + esc(rt('personName')) + '" value="' + esc(r.name || '') + '"' + (f.required && i === 0 ? ' data-req="1"' : '') + '>';
                    h += '<input type="text" data-pin="' + f.id + ':' + i + ':role" placeholder="' + esc(rt('personRole')) + '" value="' + esc(r.role || '') + '">';
                    h += (prows.length > 1 ? '<button type="button" class="row-rm no-print" data-rmrow="' + f.id + ':' + i + '">✕</button>' : '<span class="row-rm-ph"></span>');
                    h += '</div>';
                });
                h += '</div><button type="button" class="row-add no-print" data-addrow="' + f.id + '">' + esc(rt('addPerson')) + '</button>';
                break; }
            case 'signatures': {
                var srows = (Array.isArray(v) && v.length) ? v : [{}];
                h += lbl + '<div class="rows">';
                srows.forEach(function (r, i) {
                    h += '<div class="srow"><div class="srow-top">';
                    h += '<input type="text" data-pin="' + f.id + ':' + i + ':name" placeholder="' + esc(rt('personName')) + '" value="' + esc(r.name || '') + '"' + (f.required && i === 0 ? ' data-req="1"' : '') + '>';
                    h += '<input type="date" data-pin="' + f.id + ':' + i + ':date" value="' + esc(r.date || '') + '">';
                    h += (srows.length > 1 ? '<button type="button" class="row-rm no-print" data-rmrow="' + f.id + ':' + i + '">✕</button>' : '<span class="row-rm-ph"></span>');
                    h += '</div>';
                    h += '<div class="sigbox"><canvas class="sigpad" width="300" height="90" data-sig="' + f.id + ':' + i + '"></canvas>';
                    h += '<div class="sigmeta"><span>✍ ' + esc(rt('signHint')) + '</span><button type="button" class="sigclear no-print" data-sigclear="' + f.id + ':' + i + '">✕ ' + esc(rt('clearSig')) + '</button></div></div>';
                    h += '</div>';
                });
                h += '</div><button type="button" class="row-add no-print" data-addrow="' + f.id + '">' + esc(rt('addSignature')) + '</button>';
                break; }
            case 'photos':
                var photos = Array.isArray(v) ? v : [];
                h += lbl + '<div class="photos-zone' + (photos.length ? ' hasphotos' : '') + '" data-pzone="' + f.id + '">';
                if (photos.length) {
                    h += '<div class="photo-grid">';
                    photos.forEach(function (p, i) {
                        h += '<div class="photo-item"><img src="' + p + '" alt=""><button type="button" class="rm no-print" data-rmphoto="' + f.id + ':' + i + '">✕ ' + esc(rt('removePhoto')) + '</button></div>';
                    });
                    h += '</div>';
                }
                h += '<button type="button" class="addphoto-btn no-print" data-addphoto="' + f.id + '">' + esc(rt('addPhotos')) + '</button>';
                h += '<input type="file" accept="image/*" multiple style="display:none" data-photoinput="' + f.id + '">';
                h += '</div>'; break;
            case 'info':
                h = '<div class="fg sp' + (f.span || 3) + '"><div class="info-text">' + esc(pick(f.label)) + '</div>'; break;
            default: // text, email, tel, date, number
                h += lbl + '<input type="' + f.type + '" data-fid="' + f.id + '"' + (f.required ? ' data-req="1"' : '') + ' value="' + esc(v || '') + '">';
        }
        return h + '</div>';
    }

    function render() {
        document.documentElement.lang = lang;
        document.title = pick(def.title) || 'Skjema';
        // Språkbar
        var lb = '<span class="note">' + esc(rt('langNote')) + '</span>';
        LANGS.forEach(function (l) {
            lb += '<button type="button" class="langbtn' + (l.code === lang ? ' active' : '') + '" data-lang="' + l.code + '" title="' + esc(l.name) + '">' + FLAGS[l.code] + '<span>' + l.code.toUpperCase() + '</span></button>';
        });
        document.getElementById('ff-langbar').innerHTML = lb;
        // Skjema
        var h = '<div class="header">';
        h += '<div class="header-left">' + (def.logo ? '<img src="' + def.logo + '" alt="logo">' : '') + '</div>';
        h += '<div class="header-center"><h1>' + esc(pick(def.title)) + '</h1>' + (pick(def.subtitle) ? '<div class="subtitle">' + esc(pick(def.subtitle)) + '</div>' : '') + '</div>';
        h += '<div class="header-right"></div></div>';
        h += '<div class="form-content">';
        def.sections.forEach(function (s) {
            var st = pick(s.title);
            h += '<div class="section">' + (st ? '<div class="section-title">' + esc(st) + '</div>' : '') + '<div class="fgrid">';
            s.fields.forEach(function (f) { h += fieldHtml(f); });
            h += '</div></div>';
        });
        h += '<div class="gerr" id="ff-gerr">' + esc(rt('fillRequired')) + '</div>';
        h += '<div class="form-actions no-print">';
        h += '<button type="button" class="btn btn-primary" id="ff-pdf">📄 ' + esc(rt('downloadPdf')) + '</button>';
        h += '<button type="button" class="btn btn-save" id="ff-save">💾 ' + esc(rt('saveFilled')) + '</button>';
        h += '<button type="button" class="btn btn-reset" id="ff-reset">🗑 ' + esc(rt('reset')) + '</button>';
        h += '</div><div class="save-hint no-print">' + esc(rt('saveFilledHint')) + '</div>';
        h += '</div>';
        document.getElementById('ff-form').innerHTML = h;
        // Modal
        document.getElementById('ff-modal-text').textContent = rt('resetConfirm');
        document.getElementById('ff-modal-yes').textContent = rt('confirm');
        document.getElementById('ff-modal-no').textContent = rt('cancel');
        bind();
    }

    function collect() {
        document.querySelectorAll('[data-fid]').forEach(function (el) {
            var id = el.getAttribute('data-fid');
            if (el.type === 'radio') {
                if (el.checked) {
                    state.values[id] = el.hasAttribute('data-yn') ? el.getAttribute('data-yn') : parseInt(el.getAttribute('data-idx'), 10);
                }
            } else if (el.type === 'checkbox') {
                if (!Array.isArray(state.values[id])) state.values[id] = [];
            } else {
                state.values[id] = el.value;
            }
        });
        // checkbox-grupper samles separat (hele gruppen hver gang)
        var cbIds = {};
        document.querySelectorAll('input[type=checkbox][data-fid]').forEach(function (el) { cbIds[el.getAttribute('data-fid')] = 1; });
        Object.keys(cbIds).forEach(function (id) {
            var arr = [];
            document.querySelectorAll('input[type=checkbox][data-fid="' + id + '"]').forEach(function (el) {
                if (el.checked) arr.push(parseInt(el.getAttribute('data-idx'), 10));
            });
            state.values[id] = arr;
        });
        // rad-felter (personliste / signaturer) — signaturbilder beholdes fra state
        var rowIds = {};
        document.querySelectorAll('[data-pin]').forEach(function (el) {
            rowIds[el.getAttribute('data-pin').split(':')[0]] = 1;
        });
        Object.keys(rowIds).forEach(function (id) {
            var old = Array.isArray(state.values[id]) ? state.values[id] : [];
            var rows = [];
            document.querySelectorAll('[data-pin]').forEach(function (el) {
                var p = el.getAttribute('data-pin').split(':');
                if (p[0] !== id) return;
                var idx = parseInt(p[1], 10);
                rows[idx] = rows[idx] || {};
                rows[idx][p[2]] = el.value;
                if (old[idx] && old[idx].sig) rows[idx].sig = old[idx].sig;
            });
            state.values[id] = rows;
        });
        state.lang = lang;
    }

    function bind() {
        document.querySelectorAll('.langbtn').forEach(function (b) {
            b.onclick = function () { collect(); lang = b.getAttribute('data-lang'); render(); };
        });
        document.querySelectorAll('.opt input').forEach(function (inp) {
            inp.onchange = function () {
                var group = inp.closest('.optwrap, .yn');
                if (group) {
                    group.querySelectorAll('.opt').forEach(function (o) {
                        var oi = o.querySelector('input');
                        o.classList.toggle('checked', oi.checked);
                    });
                }
            };
        });
        document.querySelectorAll('[data-addphoto]').forEach(function (b) {
            b.onclick = function () {
                document.querySelector('[data-photoinput="' + b.getAttribute('data-addphoto') + '"]').click();
            };
        });
        document.querySelectorAll('[data-photoinput]').forEach(function (inp) {
            inp.onchange = function () {
                var id = inp.getAttribute('data-photoinput');
                var files = Array.prototype.slice.call(inp.files || []);
                if (!files.length) return;
                collect();
                if (!Array.isArray(state.values[id])) state.values[id] = [];
                var left = files.length;
                files.forEach(function (file) {
                    var r = new FileReader();
                    r.onload = function () {
                        // Skaler ned store bilder så filen ikke eser ut
                        var img = new Image();
                        img.onload = function () {
                            var max = 1400, w = img.width, hh = img.height;
                            if (w > max || hh > max) { var k = max / Math.max(w, hh); w = Math.round(w * k); hh = Math.round(hh * k); }
                            var c = document.createElement('canvas'); c.width = w; c.height = hh;
                            c.getContext('2d').drawImage(img, 0, 0, w, hh);
                            state.values[id].push(c.toDataURL('image/jpeg', 0.82));
                            if (--left === 0) render();
                        };
                        img.src = r.result;
                    };
                    r.readAsDataURL(file);
                });
            };
        });
        document.querySelectorAll('[data-rmphoto]').forEach(function (b) {
            b.onclick = function () {
                var parts = b.getAttribute('data-rmphoto').split(':');
                collect();
                state.values[parts[0]].splice(parseInt(parts[1], 10), 1);
                render();
            };
        });
        document.querySelectorAll('[data-addrow]').forEach(function (b) {
            b.onclick = function () {
                var id = b.getAttribute('data-addrow');
                collect();
                if (!Array.isArray(state.values[id])) state.values[id] = [{}];
                state.values[id].push({});
                render();
            };
        });
        document.querySelectorAll('[data-rmrow]').forEach(function (b) {
            b.onclick = function () {
                var p = b.getAttribute('data-rmrow').split(':');
                collect();
                state.values[p[0]].splice(parseInt(p[1], 10), 1);
                render();
            };
        });
        document.querySelectorAll('canvas[data-sig]').forEach(function (cv) {
            var p = cv.getAttribute('data-sig').split(':');
            var ctx = cv.getContext('2d');
            ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#1a2b4a';
            var row = (state.values[p[0]] || [])[parseInt(p[1], 10)];
            if (row && row.sig) {
                var im = new Image();
                im.onload = function () { ctx.drawImage(im, 0, 0, cv.width, cv.height); };
                im.src = row.sig;
            }
            var drawing = false;
            function pos(e) {
                var r = cv.getBoundingClientRect();
                return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height];
            }
            cv.onpointerdown = function (e) {
                drawing = true;
                if (cv.setPointerCapture) cv.setPointerCapture(e.pointerId);
                var pt = pos(e);
                ctx.beginPath(); ctx.moveTo(pt[0], pt[1]); ctx.lineTo(pt[0] + 0.1, pt[1] + 0.1); ctx.stroke();
                e.preventDefault();
            };
            cv.onpointermove = function (e) {
                if (!drawing) return;
                var pt = pos(e);
                ctx.lineTo(pt[0], pt[1]); ctx.stroke();
                e.preventDefault();
            };
            cv.onpointerup = cv.onpointercancel = function () {
                if (!drawing) return;
                drawing = false;
                collect();
                var idx = parseInt(p[1], 10);
                if (!Array.isArray(state.values[p[0]])) state.values[p[0]] = [];
                if (!state.values[p[0]][idx]) state.values[p[0]][idx] = {};
                state.values[p[0]][idx].sig = cv.toDataURL('image/png');
            };
        });
        document.querySelectorAll('[data-sigclear]').forEach(function (b) {
            b.onclick = function () {
                var p = b.getAttribute('data-sigclear').split(':');
                var cv = document.querySelector('canvas[data-sig="' + p[0] + ':' + p[1] + '"]');
                cv.getContext('2d').clearRect(0, 0, cv.width, cv.height);
                var row = (state.values[p[0]] || [])[parseInt(p[1], 10)];
                if (row) delete row.sig;
            };
        });
        document.getElementById('ff-pdf').onclick = savePdf;
        document.getElementById('ff-save').onclick = saveFilled;
        document.getElementById('ff-reset').onclick = function () {
            document.getElementById('ff-modal').style.display = 'flex';
        };
        document.getElementById('ff-modal-yes').onclick = function () {
            state.values = {};
            document.getElementById('ff-modal').style.display = 'none';
            render();
        };
        document.getElementById('ff-modal-no').onclick = function () {
            document.getElementById('ff-modal').style.display = 'none';
        };
    }

    function validate() {
        var ok = true;
        document.querySelectorAll('[data-req="1"]').forEach(function (el) {
            var bad = !el.value;
            el.classList.toggle('invalid', bad);
            if (bad) ok = false;
        });
        document.querySelectorAll('[data-reqgroup]').forEach(function (g) {
            var any = false;
            g.querySelectorAll('input').forEach(function (i) { if (i.checked) any = true; });
            g.style.outline = any ? '' : '2px solid rgba(231,76,60,.6)';
            g.style.borderRadius = '6px';
            if (!any) ok = false;
        });
        document.getElementById('ff-gerr').style.display = ok ? 'none' : 'block';
        return ok;
    }

    function slug() {
        return (pick(def.title) || 'skjema').toLowerCase().replace(/[^a-z0-9æøåäöüńłżź]+/gi, '-').replace(/^-+|-+$/g, '') || 'skjema';
    }

    function saveFilled() {
        collect();
        var clone = document.documentElement.cloneNode(true);
        var app = clone.querySelector('#ff-form'); if (app) app.innerHTML = '';
        var lb = clone.querySelector('#ff-langbar'); if (lb) lb.innerHTML = '';
        var st = clone.querySelector('#ff-state');
        st.textContent = JSON.stringify(state).replace(/</g, '\\u003c');
        var html = '<!DOCTYPE html>\n' + clone.outerHTML;
        var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = slug() + '-utfylt.html';
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    }

    function savePdf() {
        if (!validate()) return;
        if (typeof window.jspdf === 'undefined' || typeof html2canvas === 'undefined') {
            alert('PDF libraries not loaded — check your internet connection and try again.');
            return;
        }
        collect();
        var btn = document.getElementById('ff-pdf');
        var orig = btn.textContent;
        btn.textContent = rt('generatingPdf');
        var hide = document.querySelectorAll('.no-print');
        hide.forEach(function (el) { el.style.display = 'none'; });
        var container = document.getElementById('ff-container');
        html2canvas(container, { scale: 1.5, useCORS: true, allowTaint: true, backgroundColor: '#ffffff', logging: false }).then(function (canvas) {
            hide.forEach(function (el) { el.style.display = ''; });
            btn.textContent = orig;
            var jsPDF = window.jspdf.jsPDF;
            var pdf = new jsPDF('p', 'mm', 'a4');
            var pageW = 210, pageH = 297, margin = 10;
            var imgW = pageW - 2 * margin;
            var imgH = canvas.height * imgW / canvas.width;
            var maxH = pageH - 2 * margin;
            if (imgH <= maxH) {
                pdf.addImage(canvas.toDataURL('image/png', 1.0), 'PNG', margin, margin, imgW, imgH);
            } else {
                var remaining = imgH, page = 0;
                while (remaining > 0 && page < 15) {
                    if (page > 0) pdf.addPage();
                    var pageImgH = Math.min(remaining, maxH);
                    var srcY = (imgH - remaining) * canvas.height / imgH;
                    var srcH = pageImgH * canvas.height / imgH;
                    var tc = document.createElement('canvas');
                    tc.width = canvas.width; tc.height = srcH;
                    tc.getContext('2d').drawImage(canvas, 0, srcY, canvas.width, srcH, 0, 0, canvas.width, srcH);
                    pdf.addImage(tc.toDataURL('image/png', 1.0), 'PNG', margin, margin, imgW, pageImgH);
                    remaining -= pageImgH; page++;
                }
            }
            pdf.save(slug() + '.pdf');
        }).catch(function (e) {
            hide.forEach(function (el) { el.style.display = ''; });
            btn.textContent = orig;
            console.error(e);
            alert('PDF error: ' + e.message);
        });
    }

    render();
}

// ── Bygg selve HTML-strengen ────────────────────────────────────────────
function hexToSoft(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
    if (!m) return { soft: '#fff3e0', glow: 'rgba(240,108,9,.2)' };
    var n = parseInt(m[1], 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return {
        soft: 'rgba(' + r + ',' + g + ',' + b + ',.08)',
        glow: 'rgba(' + r + ',' + g + ',' + b + ',.22)'
    };
}

function buildExportHTML(def, initialState) {
    var bundle = { def: def, rt: RT, flags: FLAG_SVG, langs: LANGS };
    var state = initialState || { lang: def.defaultLang || 'no', values: {} };
    var colors = hexToSoft(def.color);
    var jsonBundle = JSON.stringify(bundle).replace(/</g, '\\u003c');
    var jsonState = JSON.stringify(state).replace(/</g, '\\u003c');
    var titleTxt = pick(def.title, def.defaultLang) || 'Skjema';
    var madeWith = pick(RT.madeWith, def.defaultLang);

    var parts = [];
    parts.push('<!DOCTYPE html>');
    parts.push('<html lang="' + (def.defaultLang || 'no') + '">');
    parts.push('<head>');
    parts.push('<meta charset="UTF-8">');
    parts.push('<meta name="viewport" content="width=device-width, initial-scale=1.0">');
    parts.push('<title>' + titleTxt.replace(/</g, '&lt;') + '</title>');
    parts.push('<scr' + 'ipt src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></scr' + 'ipt>');
    parts.push('<scr' + 'ipt src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></scr' + 'ipt>');
    parts.push('<style>:root{--accent:' + (def.color || '#f06c09') + ';--accent-soft:' + colors.soft + ';--accent-glow:' + colors.glow + ';}' + EXPORT_CSS + '</style>');
    parts.push('</head><body>');
    parts.push('<div class="langbar no-print" id="ff-langbar"></div>');
    parts.push('<div class="container" id="ff-container"><div id="ff-form"></div></div>');
    parts.push('<div class="footer-credit no-print">' + madeWith.replace(/</g, '&lt;') + '</div>');
    parts.push('<div class="modal-overlay" id="ff-modal"><div class="modal"><p id="ff-modal-text"></p><div class="btns"><button class="btn btn-reset" id="ff-modal-yes"></button><button class="btn" style="background:#757575;color:#fff" id="ff-modal-no"></button></div></div></div>');
    parts.push('<scr' + 'ipt id="ff-def" type="application/json">' + jsonBundle + '</scr' + 'ipt>');
    parts.push('<scr' + 'ipt id="ff-state" type="application/json">' + jsonState + '</scr' + 'ipt>');
    parts.push('<scr' + 'ipt>(' + __FF_RUNTIME__.toString() + ')();</scr' + 'ipt>');
    parts.push('</body></html>');
    return parts.join('\n');
}

// ── Lenkedeling: komprimer skjemadefinisjonen inn i URL-fragmentet ──────
function _b64urlEncode(u8) {
    let s = '';
    for (let i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function _b64urlDecode(str) {
    const b = atob(str.replace(/-/g, '+').replace(/_/g, '/'));
    const u8 = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) u8[i] = b.charCodeAt(i);
    return u8;
}

// Returnerer hash-delen, f.eks. "z=<base64url-deflate>" (eller "j=" uten komprimering)
async function defToHash(def) {
    const bytes = new TextEncoder().encode(JSON.stringify(def));
    if (typeof CompressionStream !== 'undefined') {
        const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'));
        const buf = await new Response(stream).arrayBuffer();
        return 'z=' + _b64urlEncode(new Uint8Array(buf));
    }
    return 'j=' + _b64urlEncode(bytes);
}

// Motsatt vei: hash → def (brukes av skjema.html)
async function hashToDef(hash) {
    const m = /^([zj])=(.+)$/.exec(hash || '');
    if (!m) return null;
    const u8 = _b64urlDecode(m[2]);
    let jsonBytes = u8;
    if (m[1] === 'z') {
        const stream = new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        jsonBytes = new Uint8Array(await new Response(stream).arrayBuffer());
    }
    return JSON.parse(new TextDecoder().decode(jsonBytes));
}

if (typeof module !== 'undefined') { module.exports = { buildExportHTML, EXPORT_CSS, defToHash, hashToDef }; }
