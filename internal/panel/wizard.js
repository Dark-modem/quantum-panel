// wizard.js — the /mesh setup wizard (phase 7): a step-by-step fa/en flow
// for a non-expert. EVERYTHING rides the existing mesh REST API — the
// wizard holds no state of its own beyond the in-progress form; the
// server validates every call (the same endpoints the API docs describe).
//
// Steps: 1 datacenters → 2 iran servers (+enroll) → 3 foreign servers
// (+enroll) → 4 tunnel slots per pair (engines limited to signed
// artifacts for the agent's arch) → 5 weights per foreign server
// (slider, resolved preview) → 6 forward rules → 7 review+create
// (generator API, then weights+forwards applied to the new topology,
// then a live ack/state page).
(function () {
  'use strict';

  var LANG = localStorage.getItem('wiz_lang') || 'en';
  var S = { dcs: [], iran: [], foreign: [], pairs: [], weights: {}, tw: {}, forwards: [],
            params: {}, topoId: 0, step: 1 };
  var T = {
    en: {
      title: 'Quantum — Setup Wizard',
      ep_title: 'Parameters', ep_gen: 'generate', ep_set: 'set', ep_unset: 'not set',
      ep_secret_note: 'secrets are write-only: they never come back after saving',
      ep_no_tpl: 'no parameter template for this engine — raw JSON only',
      s1: 'Datacenters', s2: 'Iran servers', s3: 'Foreign servers', s4: 'Tunnel slots',
      s5: 'Weights', s6: 'Forwards', s7: 'Review & create',
      dc_name: 'Datacenter name', coeff: 'Price coefficient', add_dc: 'Add datacenter',
      srv_name: 'Server name', srv_addr: 'Address (IP or host)', add_srv: 'Add server',
      install_cmd: 'Install command (run on the server):', copy: 'Copy',
      waiting: 'waiting for the agent to connect…', connected: 'agent connected ✓',
      next: 'Next ›', back: '‹ Back', create: 'Create topology',
      per_pair: 'tunnels per pair', engine: 'engine', k_hint: 'K tunnels per pair',
      no_artifact: 'no signed artifact for this agent arch — upload one in the Engines tab',
      weight: 'Weight', resolved: 'resolved', forward_port: 'Listen port', proto: 'Proto',
      target: 'Target (host:port)', add_fwd: 'Add forward rule',
      review: 'Review', created: 'Topology created — waiting for acks…',
      tunnels: 'tunnels', pairs: 'pairs', state: 'State',
      need_dc: 'Add at least one Iran datacenter first.',
      need_srv: 'Add at least one server here first.',
      need_engines: 'No engine has a signed artifact for the agents — upload one in the Engines tab first.'
    },
    fa: {
      title: 'کوانتوم — راهنمای راه‌اندازی',
      ep_title: 'پارامترها', ep_gen: 'تولید', ep_set: 'ثبت شده', ep_unset: 'ثبت نشده',
      ep_secret_note: 'رمزها فقط یک‌بار نوشته می‌شوند و پس از ذخیره هرگز نمایش داده نمی‌شوند',
      ep_no_tpl: 'برای این موتور قالبی نیست — JSON خام',
      s1: 'دیتاسنترها', s2: 'سرورهای ایران', s3: 'سرورهای خارج', s4: 'اسلات تونل‌ها',
      s5: 'وزن‌ها', s6: 'فورواردها', s7: 'بازبینی و ساخت',
      dc_name: 'نام دیتاسنتر', coeff: 'ضریب قیمت', add_dc: 'افزودن دیتاسنتر',
      srv_name: 'نام سرور', srv_addr: 'آدرس (IP یا هاست)', add_srv: 'افزودن سرور',
      install_cmd: 'دستور نصب (روی سرور اجرا کنید):', copy: 'کپی',
      waiting: 'در انتظار اتصال عامل…', connected: 'عامل متصل شد ✓',
      next: 'بعدی ›', back: '‹ قبلی', create: 'ساخت توپولوژی',
      per_pair: 'تونل به ازای هر جفت', engine: 'موتور', k_hint: 'K تونل برای هر جفت',
      no_artifact: 'فایل امضاشده برای معماری این عامل نیست — از تب Engines بارگذاری کنید',
      weight: 'وزن', resolved: 'نهایی', forward_port: 'پورت شنونده', proto: 'پروتکل',
      target: 'مقصد (هاست:پورت)', add_fwd: 'افزودن فوروارد',
      review: 'بازبینی', created: 'توپولوژی ساخته شد — در انتظار تأیید عامل‌ها…',
      tunnels: 'تونل', pairs: 'جفت', state: 'وضعیت',
      need_dc: 'ابتدا حداقل یک دیتاسنتر ایران اضافه کنید.',
      need_srv: 'ابتدا حداقل یک سرور اینجا اضافه کنید.',
      need_engines: 'هیچ موتوری فایل امضاشده ندارد — ابتدا از تب Engines بارگذاری کنید.'
    }
  };
  function t(k) { return (T[LANG] && T[LANG][k]) || T.en[k] || k; }

  function csrfToken() {
    var m = document.cookie.match(/(?:^|;\s*)gre_csrf=([^;]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  }
  function base() { return location.pathname.replace(/\/mesh-wizard\/?$/, '/'); }
  function api(method, path, body) {
    var opt = { method: method, headers: { 'X-CSRF-Token': csrfToken() } };
    if (body !== undefined) { opt.headers['Content-Type'] = 'application/json'; opt.body = JSON.stringify(body); }
    return fetch(base() + 'api/mesh/' + path, opt).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok) throw new Error(j.error || ('HTTP ' + r.status));
        return j;
      });
    });
  }
  function agentAPI(method, path, body) {
    var opt = { method: method, headers: { 'X-CSRF-Token': csrfToken() } };
    if (body !== undefined) { opt.headers['Content-Type'] = 'application/json'; opt.body = JSON.stringify(body); }
    return fetch(base() + path, opt).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok) throw new Error(j.error || j.message || ('HTTP ' + r.status));
        return j;
      });
    });
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function say(m, isErr) {
    var el = document.getElementById('msg');
    el.innerHTML = '<span class="' + (isErr ? 'pill down' : 'muted') + '">' + esc(m) + '</span>';
  }

  // ---- step renderers ----------------------------------------------------
  var STEPS = ['s1', 's2', 's3', 's4', 's5', 's6', 's7'];

  function renderSteps() {
    var el = document.getElementById('steps');
    el.innerHTML = STEPS.map(function (s, i) {
      var cls = (i + 1 === S.step ? 'on' : (i + 1 < S.step ? 'done' : ''));
      return '<span class="' + cls + '">' + (i + 1) + '. ' + esc(t(s)) + '</span>';
    }).join('');
  }

  function step1() {
    var el = document.getElementById('step-body');
    el.innerHTML = '<div class="card"><div class="row">' +
      '<input id="dc-name" placeholder="' + esc(t('dc_name')) + '">' +
      '<input id="dc-coeff" type="number" step="0.1" min="0.1" value="1.0" style="width:110px" title="' + esc(t('coeff')) + '">' +
      '<button class="act primary" id="add-dc">' + esc(t('add_dc')) + '</button></div>' +
      '<table id="dc-table"><tr><th>' + esc(t('dc_name')) + '</th><th>' + esc(t('coeff')) + '</th></tr></table></div>';
    document.getElementById('add-dc').onclick = function () {
      var name = document.getElementById('dc-name').value.trim();
      var coeff = parseFloat(document.getElementById('dc-coeff').value) || 1.0;
      if (!name) { say(t('dc_name'), true); return; }
      api('POST', 'datacenters', { name: name, kind: 'iran', price_coefficient: coeff })
        .then(function () { S.dcs.push({ name: name, coeff: coeff }); say(''); step1(); })
        .catch(function (e) { say(e.message, true); });
    };
    var rows = S.dcs.map(function (d) {
      return '<tr><td>' + esc(d.name) + '</td><td>' + d.coeff + '</td></tr>';
    }).join('');
    document.getElementById('dc-table').insertAdjacentHTML('beforeend', rows);
  }

  // Servers: iran (per datacenter) or foreign. Each added server gets a
  // fresh enroll token + the exact install command + a live indicator.
  function stepServers(kind) {
    var el = document.getElementById('step-body');
    var html = '';
    if (kind === 'iran') {
      S.dcs.forEach(function (d, di) {
        html += '<div class="card"><b>' + esc(d.name) + '</b><div class="row">' +
          '<input id="srv-name-' + di + '" placeholder="' + esc(t('srv_name')) + '">' +
          '<input id="srv-addr-' + di + '" placeholder="' + esc(t('srv_addr')) + '">' +
          '<button class="act primary" data-add-iran="' + di + '">' + esc(t('add_srv')) + '</button></div>' +
          '<div data-srvlist="' + di + '"></div></div>';
      });
    } else {
      html += '<div class="card"><div class="row">' +
        '<input id="srv-name-f" placeholder="' + esc(t('srv_name')) + '">' +
        '<input id="srv-addr-f" placeholder="' + esc(t('srv_addr')) + '">' +
        '<button class="act primary" data-add-f="1">' + esc(t('add_srv')) + '</button></div>' +
        '<div data-srvlist="f"></div></div>';
    }
    el.innerHTML = html;
    var listEl = function (k) { return document.querySelector('[data-srvlist="' + k + '"]'); };
    var renderList = function (k, list) {
      listEl(k).innerHTML = list.map(function (s) {
        var state = s.online ? '<span class="pill ok">' + esc(t('connected')) + '</span>'
                             : '<span class="pill warn">' + esc(t('waiting')) + '</span>';
        return '<div class="row"><b>' + esc(s.name) + '</b> ' + state +
          (s.online ? '' : '<pre class="cmd">' + esc(s.installCmd) + '</pre>' +
           '<button class="act" data-copy="' + esc(s.name) + '">' + esc(t('copy')) + '</button>') + '</div>';
      }).join('');
      listEl(k).querySelectorAll('[data-copy]').forEach(function (b) {
        b.onclick = function () {
          var s = list.filter(function (x) { return x.name === b.dataset.copy; })[0];
          if (s) navigator.clipboard.writeText(s.installCmd).then(function () { say('copied ✓'); });
        };
      });
    };
    var addServer = function (name, addr, dcId, role, listKey, list) {
      if (!name || !addr) { say(t('srv_name') + ' / ' + t('srv_addr'), true); return; }
      api('POST', 'servers', { name: name, role: role, datacenter_id: dcId, address: addr })
        .then(function (sv) {
          return agentAPI('POST', 'api/agents/tokens', { role: role, label: name, expires_days: 7 })
            .then(function (tok) {
              var url = location.origin + base().replace(/\/$/, '');
              // The agent installer is its own script in the agent repository
              // (owner's order 2026-12-06): one command, no root shell needed.
              var cmd = 'bash <(curl -fsSL https://raw.githubusercontent.com/Dark-modem/quantum-agent/main/install-agent.sh)' +
                ' --server ' + url + ' --token ' + tok.token + ' --name ' + name + ' --role ' + role;
              list.push({ name: name, id: sv.id, online: false, installCmd: cmd });
              renderList(listKey, list);
              pollAgent(listKey, list, name);
              say('');
            });
        })
        .catch(function (e) { say(e.message, true); });
    };
    var pollAgent = function (listKey, list, name) {
      var iv = setInterval(function () {
        agentAPI('GET', 'api/agents').then(function (r) {
          var recs = r.agents || r || [];
          var rec = (Array.isArray(recs) ? recs : []).filter(function (a) { return a.name === name; })[0];
          if (rec && rec.status === 'online') {
            clearInterval(iv);
            var me = null;
            list.forEach(function (x) { if (x.name === name) { x.online = true; x.agentId = rec.id; me = x; } });
            // link the fresh agent to the server it belongs to (the topology
            // compiler and per-DC billing both key off this link)
            if (me && me.id) {
              fetch(base() + 'api/mesh/agents/' + rec.id + '/link', {
                method: 'POST', headers: { 'X-CSRF-Token': csrfToken(), 'Content-Type': 'application/json' },
                body: JSON.stringify({ server_id: me.id })
              }).catch(function () {});
            }
            renderList(listKey, list);
          }
        }).catch(function () {});
      }, 3000);
    };
    if (kind === 'iran') {
      S.dcs.forEach(function (d, di) {
        S['iranDc' + di] = S['iranDc' + di] || [];
        renderList(di, S['iranDc' + di]);
        var btn = document.querySelector('[data-add-iran="' + di + '"]');
        if (btn) btn.onclick = function () {
          if (!S.dcs.length) { say(t('need_dc'), true); return; }
          addServer(document.getElementById('srv-name-' + di).value.trim(),
                    document.getElementById('srv-addr-' + di).value.trim(),
                    d.id, 'iran', di, S['iranDc' + di]);
        };
      });
    } else {
      S.foreign = S.foreign || [];
      renderList('f', S.foreign);
      var fb = document.querySelector('[data-add-f]');
      if (fb) fb.onclick = function () {
        addServer(document.getElementById('srv-name-f').value.trim(),
                  document.getElementById('srv-addr-f').value.trim(),
                  0, 'foreign', 'f', S.foreign);
      };
    }
  }

  // ---- engine parameter templates (phase 9 2a) ------------------------------
  var TPL = null; // cached GET engines/templates
  function templates() {
    if (TPL) return Promise.resolve(TPL);
    return api('GET', 'engines/templates').then(function (r) {
      TPL = {};
      (r.templates || []).forEach(function (t) { TPL[t.engine] = t.fields; });
      return TPL;
    });
  }
  // Render one typed param form; returns the inner HTML. Secret fields
  // render as password inputs with a generate button; the value lives
  // only in the DOM until the form is submitted.
  function paramFormHTML(engine, key, current) {
    var fields = (TPL && TPL[engine]) || null;
    if (!fields) return '<p class="muted">' + esc(t('ep_no_tpl')) + '</p>';
    var cur = {};
    try { cur = JSON.parse(current || '{}'); } catch (e) {}
    var html = '<p class="muted">' + esc(t('ep_secret_note')) + '</p>';
    fields.forEach(function (f, i) {
      var id = 'ep-' + key + '-' + i;
      var label = LANG === 'fa' ? f.label_fa : f.label_en;
      var v = cur[f.json];
      var maskedSet = f.kind === 'secret' && typeof v === 'string' && v !== '';
      html += '<div class="row"><label for="' + id + '">' + esc(label) + '</label>';
      if (f.kind === 'number') {
        html += '<input type="number" id="' + id + '" data-ep="' + f.json + '" data-kind="number" value="' + esc(v != null ? v : (f.default || '')) + '">';
      } else if (f.kind === 'secret') {
        html += '<input type="password" id="' + id + '" data-ep="' + f.json + '" data-kind="secret" data-gen="' + esc(f.generator || '') + '" placeholder="' + (maskedSet ? esc(t('ep_set')) : '') + '" value="">';
        html += '<span class="muted">' + (maskedSet ? esc(t('ep_set')) : esc(t('ep_unset'))) + '</span>';
        if (f.generator) html += ' <button class="act" data-genbtn="' + id + '">' + esc(t('ep_gen')) + '</button>';
        if (f.hint) html += '<span class="muted">' + esc(f.hint) + '</span>';
      } else {
        html += '<input type="text" id="' + id + '" data-ep="' + f.json + '" data-kind="string" value="' + esc(v != null ? v : (f.default || '')) + '">';
      }
      if (f.required) html += ' <span class="muted">*</span>';
      html += '</div>';
    });
    return html;
  }
  // Wire generate buttons inside a container: crypto.getRandomValues —
  // the random secret is born in the browser.
  function wireGenerators(container) {
    container.querySelectorAll('[data-genbtn]').forEach(function (b) {
      b.onclick = function () {
        var inp = document.getElementById(b.dataset.genbtn);
        if (!inp) return;
        var bytes = new Uint8Array(24);
        crypto.getRandomValues(bytes);
        var val = btoa(String.fromCharCode.apply(null, bytes));
        if (inp.dataset.gen === 'uuid') {
          var h = '';
          bytes.forEach(function (x) { h += ('0' + x.toString(16)).slice(-2); });
          val = h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
        }
        inp.value = val;
        inp.type = 'text';
      };
    });
  }
  // Collect the form into engine_params JSON; masked (empty) secrets are
  // OMITTED so the server merge keeps the stored values.
  function collectParams(key) {
    var out = {};
    document.querySelectorAll('[data-ep][id^="ep-' + key + '-"]').forEach(function (inp) {
      var v = inp.value.trim();
      if (inp.dataset.kind === 'number') {
        if (v !== '') out[inp.dataset.ep] = parseInt(v, 10);
      } else if (inp.dataset.kind === 'secret') {
        if (v !== '') out[inp.dataset.ep] = v;
      } else if (v !== '') {
        out[inp.dataset.ep] = v;
      }
    });
    return JSON.stringify(out);
  }

  // Step 4: for each (iran × foreign) pair choose K and the engine per slot.
  // Matrix is the default/recommended engine; everything else is labelled
  // experimental (plain-language note, phase-10 brief item 7).
  function defaultEngine(artifacts, arch) {
    var names = [];
    (artifacts || []).forEach(function (a) { if (a.goarch === arch) names.push(a.engine); });
    if (names.indexOf('matrix') >= 0) return 'matrix';
    return names[0] || 'matrix';
  }
  function step4() {
    var el = document.getElementById('step-body');
    var iran = collectIran();
    var html = '<div class="card"><p class="muted">' + esc(t('k_hint')) + '</p>' +
      '<p class="muted">' + esc(LANG === 'fa'
        ? 'Matrix موتور پیش‌فرض و توصیه‌شده است؛ سایر موتورها آزمایشی هستند (پوشش پارامترها و رفتار خرابی کمتر آزموده شده).'
        : 'Matrix is the default and recommended engine; other engines are experimental (less battle-tested parameters and failure modes).') + '</p>';
    iran.forEach(function (ir) {
      S.foreign.forEach(function (fr) {
        var key = ir.id + '-' + fr.id;
        html += '<div class="card"><b>' + esc(ir.name) + ' ↔ ' + esc(fr.name) + '</b>' +
          '<div class="row"><label>' + esc(t('per_pair')) + ': ' +
          '<input type="number" min="1" max="26" value="' + (S.pairs[key] ? S.pairs[key].k : 1) +
          '" data-k="' + key + '" style="width:70px"></label></div><div data-engines="' + key + '"></div></div>';
      });
    });
    html += '</div>';
    el.innerHTML = html;
    templates().then(function () {
      // enable-before-use (phase-11 req 6): the authoritative engine state
      // per agent comes from the UI API; artifacts are reflected in
      // can_enable/block_reason so the old artifacts fetch is gone.
      var iran = collectIran();
      var needEng = {};
      iran.forEach(function (ir) { if (ir.agentId) needEng[ir.agentId] = true; });
      var ids = Object.keys(needEng);
      return Promise.all(ids.map(function (aid) {
        return fetch(base() + 'api/ui/agents/' + aid + '/engines', { headers: { 'X-CSRF-Token': csrfToken() } })
          .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || ('HTTP ' + r.status)); return j; }); })
          .then(function (j) { return { agentId: aid, engines: j.engines || [] }; });
      }));
    }).then(function (perAgent) {
      var engByAgent = {};
      (perAgent || []).forEach(function (p) { engByAgent[p.agentId] = p.engines; });
      var iran = collectIran();
      iran.forEach(function (ir) {
        var engs = engByAgent[ir.agentId] || [];
        var usable = engs.filter(function (e) { return e.enabled && (e.installed || e.kernel); });
        var disabledAvail = engs.filter(function (e) { return !e.enabled; });
        S.foreign.forEach(function (fr) {
          var key = ir.id + '-' + fr.id;
          var box = document.querySelector('[data-engines="' + key + '"]');
          if (!box) return;
          var slot = S.pairs[key] || { k: 1, engines: [usable.length ? usable[0].engine : 'matrix'] };
          // chip strip: the agent's engine state + one-click enable
          var chips = '<div class="row" data-engchips="' + key + '">';
          chips += '<span class="muted">' + esc(LANG === 'fa' ? 'موتورهای ایجنت' : 'Agent engines') + ':</span> ';
          engs.forEach(function (e) {
            var cls = e.enabled ? 'ok' : 'dim';
            chips += '<span class="pill ' + cls + '" style="margin-inline-end:6px">' + esc(e.engine) +
              (e.enabled ? ' ✓' : '') + '</span>';
            if (!e.enabled && e.can_enable !== false) {
              chips += '<button class="act small" data-enage="' + esc(e.engine) + '" data-agid="' + esc(ir.agentId) + '" data-agname="' + esc(ir.name) + '" style="margin-inline-end:8px">' +
                esc(LANG === 'fa' ? 'فعال‌سازی روی ' + ir.name : 'Enable on ' + ir.name) + '</button>';
            }
          });
          chips += '</div>';
          if (!usable.length) {
            box.innerHTML = chips + '<p class="muted">' + esc(LANG === 'fa' ?
              'هیچ موتوری روی این ایجنت فعال نیست — یکی را فعال کنید.' :
              'No engine is enabled on this agent yet — enable one first.') + '</p>';
            return;
          }
          var opts = '';
          usable.forEach(function (e) {
            var tag = e.engine === 'matrix' ? (' · ' + (LANG === 'fa' ? 'پیش‌فرض' : 'default'))
                                            : (' · ' + (LANG === 'fa' ? 'آزمایشی' : 'experimental'));
            opts += '<option value="' + esc(e.engine) + '"' + (slot.engines[0] === e.engine ? ' selected' : '') + '>' +
              esc(e.engine) + (e.version ? ' ' + esc(e.version) : '') + tag + '</option>';
          });
          var warn = disabledAvail.length
            ? '<p class="muted">' + esc(LANG === 'fa' ? 'موتورهای غیرفعال بالا با یک کلیک فعال می‌شوند.' : 'Disabled engines above can be enabled with one click.') + '</p>'
            : '';
          var inner = chips + warn;
          for (var i2 = 0; i2 < slot.k; i2++) {
            var eng = slot.engines[i2];
            if (!usable.some(function (e) { return e.engine === eng; })) eng = usable[0].engine;
            inner += '<div class="row"><span class="muted">#' + (i2 + 1) + '</span><select data-slot="' + key + '" data-slotidx="' + i2 + '" data-eng="' + esc(eng) + '">' + opts + '</select></div>';
            inner += '<div data-params="' + key + '-' + i2 + '">' + paramFormHTML(eng, key + '-' + i2, S.params[key + '-' + i2]) + '</div>';
          }
          box.innerHTML = inner;
          box.querySelectorAll('[data-params]').forEach(function (pc) { wireGenerators(pc); });
          box.querySelectorAll('[data-enage]').forEach(function (b2) {
            b2.onclick = function () {
              var eng = b2.dataset.enage, aid = b2.dataset.agid;
              b2.disabled = true;
              fetch(base() + 'api/ui/agents/' + aid + '/engines/' + eng + '/enable', { method: 'POST', headers: { 'X-CSRF-Token': csrfToken() } })
                .then(function (r) { return r.json().then(function (jj) { if (!r.ok) { var er = new Error(jj.error || 'HTTP ' + r.status); er.ui = jj.ui; throw er; } return jj; }); })
                .then(function () { say((LANG === 'fa' ? 'موتور ' : 'Engine ') + eng + (LANG === 'fa' ? ' فعال شد' : ' enabled')); step4(); })
                .catch(function (er) { say((er.ui && er.ui.what_to_do && (er.ui.what_to_do[LANG] || er.ui.what_to_do.en)) || er.message, true); b2.disabled = false; });
            };
          });
        });
      });
    });
    // K + engine-slot wiring (the .then above re-renders only the engine
    // boxes; these inputs live outside them and must be re-wired per render)
    el.querySelectorAll('[data-k]').forEach(function (inp) {
      inp.onchange = function () {
        var key = inp.dataset.k;
        var k = Math.max(1, Math.min(26, parseInt(inp.value, 10) || 1));
        var cur = S.pairs[key] || { engines: ['matrix'] };
        var engines = [];
        for (var i = 0; i < k; i++) engines.push(cur.engines[i] || (cur.engines[0] || 'matrix'));
        S.pairs[key] = { k: k, engines: engines };
        inp.value = k;
        step4();
      };
    });
    el.querySelectorAll('[data-slot]').forEach(function (sel) {
      sel.onchange = function () {
        var key = sel.dataset.slot;
        var idx = parseInt(sel.dataset.slotidx, 10);
        var cur = S.pairs[key] || { k: 1, engines: [] };
        cur.engines[idx] = sel.value;
        S.pairs[key] = cur;
        var pc = document.querySelector('[data-params="' + key + '-' + idx + '"]');
        if (pc) {
          pc.innerHTML = paramFormHTML(sel.value, key + '-' + idx, S.params[key + '-' + idx]);
          wireGenerators(pc);
        }
      };
    });
    el.querySelectorAll('[data-ep]').forEach(function (inp) {
      inp.onchange = function () {
        var m = inp.id.match(/^ep-(.+-d+)-/);
        if (m) S.params[m[1]] = collectParams(m[1]);
      };
    });
  }

  // Step 5: PER-TUNNEL weights (phase-10 brief #6). The old pair-level
  // slider wrote one pair policy that overwrote the first tunnel instance
  // (the 30/30-split defect on real servers). Now: a pair slider seeds an
  // even per-tunnel split, each tunnel has its own editable number, and the
  // shares are shown. Apply writes tunnel_id-scoped weights for EVERY tunnel.
  function distributeWeight(total, k) {
    var out = [];
    var base = Math.floor(total / k), rem = total % k;
    for (var i = 0; i < k; i++) out.push(base + (i < rem ? 1 : 0));
    if (total < k) { // never 0 = "excluded" by accident: floors at 1 each
      for (var j = 0; j < k; j++) out[j] = 1;
    }
    return out;
  }
  function step5() {
    var el = document.getElementById('step-body');
    var iran = collectIran();
    var html = '<div class="card">';
    html += '<p class="muted">' + esc(LANG === 'fa'
      ? 'وزن هر تونل جداگانه ثبت می‌شود (تضمین: دو تونلِ یک جفت می‌توانند وزن متفاوت داشته باشند). اسلایدر، تقسیم اولیه را می‌سازد؛ هر عدد را می‌توانید جدا تغییر دهید.'
      : 'Weights are written PER TUNNEL (two tunnels of the same pair can differ). The slider seeds an even split; each number stays editable.') + '</p>';
    iran.forEach(function (ir) {
      S.foreign.forEach(function (fr) {
        var key = ir.id + '-' + fr.id;
        var k = (S.pairs[key] || { k: 1 }).k;
        if (!S.tw[key] || S.tw[key].length !== k) {
          S.tw[key] = distributeWeight(S.weights[fr.id] || 1, k);
        }
        var sum = S.tw[key].reduce(function (a, b) { return a + b; }, 0) || 1;
        html += '<div class="card" data-pair="' + key + '"><b>' + esc(ir.name) + ' ↔ ' + esc(fr.name) + '</b>' +
          '<div class="row"><label>' + esc(t('weight')) + ' ' + esc(t('per_pair')) + ': ' +
          '<input type="range" class="slider" min="1" max="26" value="' + (S.weights[fr.id] || 1) + '" data-pw="' + key + '"></label>' +
          '<span class="pill ok" data-pwval="' + key + '">' + esc(t('weight')) + ' ' + (S.weights[fr.id] || 1) + '</span></div>' +
          '<div data-twlist="' + key + '">' + twTable(key) + '</div></div>';
      });
    });
    html += '</div>';
    el.innerHTML = html;
    el.querySelectorAll('[data-pw]').forEach(function (sl) {
      sl.oninput = function () {
        var key = sl.dataset.pw;
        var frId = key.split('-')[1];
        S.weights[frId] = parseInt(sl.value, 10);
        S.tw[key] = distributeWeight(S.weights[frId], (S.pairs[key] || { k: 1 }).k);
        document.querySelector('[data-pwval="' + key + '"]').textContent = t('weight') + ' ' + S.weights[frId];
        // Re-render ONLY this pair's table: a full step re-render detaches
        // the other sliders mid-interaction (the DOM race the phase-9 smoke
        // whitelisted — now avoided by construction).
        var list = document.querySelector('[data-twlist="' + key + '"]');
        if (list) list.innerHTML = twTable(key);
        wireTw();
      };
    });
    wireTw();
  }
  function twTable(key) {
    var sum = S.tw[key].reduce(function (a, b) { return a + b; }, 0) || 1;
    var html = '<table><tr><th>#</th><th>' + esc(t('weight')) + '</th><th>' + esc(LANG === 'fa' ? 'سهم' : 'share') + '</th></tr>';
    S.tw[key].forEach(function (w, i) {
      html += '<tr><td>#' + (i + 1) + '</td>' +
        '<td><input type="number" min="0" max="1000" value="' + w + '" data-tw="' + key + '" data-i="' + i + '" style="width:80px"></td>' +
        '<td>' + Math.round(w / sum * 100) + '%</td></tr>';
    });
    return html + '</table>';
  }
  function wireTw() {
    var el = document.getElementById('step-body');
    el.querySelectorAll('[data-tw]').forEach(function (inp) {
      inp.onchange = function () {
        var key = inp.dataset.tw;
        S.tw[key][parseInt(inp.dataset.i, 10)] = Math.max(0, parseInt(inp.value, 10) || 0);
        var list = document.querySelector('[data-twlist="' + key + '"]');
        if (list) list.innerHTML = twTable(key);
        wireTw();
      };
    });
  }

  // Step 6: forward rules.
  function step6() {
    var el = document.getElementById('step-body');
    var iran = collectIran();
    var opts = iran.map(function (ir) {
      return '<option value="' + ir.id + '">' + esc(ir.name) + '</option>';
    }).join('');
    el.innerHTML = '<div class="card"><div class="row">' +
      '<select id="fwd-srv">' + opts + '</select>' +
      '<input id="fwd-port" type="number" min="1" max="65535" placeholder="' + esc(t('forward_port')) + '" style="width:120px">' +
      '<select id="fwd-proto"><option value="tcp">tcp</option><option value="udp">udp</option></select>' +
      '<input id="fwd-target" placeholder="' + esc(t('target')) + ' (127.0.0.1:443)">' +
      '<button class="act primary" id="add-fwd">' + esc(t('add_fwd')) + '</button></div>' +
      '<table id="fwd-table"><tr><th>' + esc(t('forward_port')) + '</th><th>' + esc(t('proto')) + '</th><th>' + esc(t('target')) + '</th></tr></table></div>';
    var render = function () {
      var rows = S.forwards.map(function (f) {
        var iran = collectIran().filter(function (x) { return x.id === f.local; })[0];
        return '<tr><td>' + f.port + '</td><td>' + f.proto + '</td><td>' + f.target + '</td><td class="muted">' + esc(iran ? iran.name : '') + '</td></tr>';
      }).join('');
      document.getElementById('fwd-table').insertAdjacentHTML('beforeend', rows);
    };
    document.getElementById('add-fwd').onclick = function () {
      var port = parseInt(document.getElementById('fwd-port').value, 10);
      var target = document.getElementById('fwd-target').value.trim();
      if (!port || port < 1 || port > 65535 || !target) { say(t('forward_port') + ' / ' + t('target'), true); return; }
      S.forwards.push({ local: parseInt(document.getElementById('fwd-srv').value, 10),
                        port: port, proto: document.getElementById('fwd-proto').value, target: target });
      render();
      say('');
    };
  }

  // Step 7: review + create. Create = generate → weights → forwards → status.
  function step7() {
    var el = document.getElementById('step-body');
    var iran = collectIran();
    var pairs = 0, tunnels = 0;
    var plan = '';
    iran.forEach(function (ir) {
      S.foreign.forEach(function (fr) {
        var key = ir.id + '-' + fr.id;
        var p = S.pairs[key];
        if (!p) return;
        pairs++; tunnels += p.k;
        plan += '<tr><td>' + esc(ir.name) + ' ↔ ' + esc(fr.name) + '</td><td>' + p.k + '</td><td>' +
          p.engines.join(', ') + '</td></tr>';
      });
    });
    var fwdRows = S.forwards.map(function (f) {
      var iran = collectIran().filter(function (x) { return x.id === f.local; })[0];
      return '<tr><td>' + esc(iran ? iran.name : '') + '</td><td>' + f.port + '</td><td>' + f.proto + '</td><td>' + esc(f.target) + '</td></tr>';
    }).join('');
    el.innerHTML = '<div class="card"><h3>' + esc(t('review')) + '</h3>' +
      '<p><b>' + iran.length + ' × ' + S.foreign.length + ' × K</b> = <b>' + tunnels + '</b> ' + esc(t('tunnels')) +
      ' (' + pairs + ' ' + esc(t('pairs')) + ')</p>' +
      '<table><tr><th>pair</th><th>K</th><th>engines</th></tr>' + plan + '</table>' +
      (fwdRows ? '<table><tr><th>iran</th><th>port</th><th>proto</th><th>target</th></tr>' + fwdRows + '</table>' : '') +
      '<button class="act primary" id="wiz-create">' + esc(t('create')) + '</button>' +
      '<div id="wiz-tunnels"></div></div>';
    document.getElementById('wiz-create').onclick = function () {
      createAll();
    };
  }

  function iranList() { return collectIran(); }
  function foreignList() { return S.foreign.filter(function (f) { return f.id; }); }
  var agentsRuntime = { agents: [] };

  function collectIran() {
    var out = [];
    S.dcs.forEach(function (d, di) {
      (S['iranDc' + di] || []).forEach(function (s) {
        out.push({ id: s.id, name: s.name, online: s.online, agentId: s.agentId, dc: d.name });
      });
    });
    return out;
  }

  function createAll() {
    var iran = collectIran();
    var topoName = 'wizard-' + new Date().toISOString().slice(0, 10) + '-' + Math.floor(Math.random() * 900 + 100);
    var firstTopo = null;
    var chain = Promise.resolve();
    var created = 0;
    // One topology per (iran server, foreign server) pair carries the
    // pair's K tunnels with the chosen engines; weights + forwards apply
    // to the pair's topology after generation.
    iran.forEach(function (ir) {
      S.foreign.forEach(function (fr) {
        var key = ir.id + '-' + fr.id;
        var p = S.pairs[key];
        if (!p) return;
        chain = chain.then(function () {
          var eparams = [];
          for (var i = 0; i < p.k; i++) {
            var pj = S.params[key + '-' + i];
            eparams.push(pj ? JSON.parse(pj) : {});
          }
          return api('POST', 'topologies/generate', {
            name: topoName + '-' + ir.id + '-' + fr.id,
            iran_servers: [ir.id], foreign_servers: [fr.id],
            tunnels_per_pair: p.k, engines: p.engines, engine_params: eparams, enabled: true
          }).then(function (r) {
            created++;
            // The generator answers {topology_id: N, tunnels: [...]}.
            if (!firstTopo) firstTopo = r.topology_id;
            S.topoForPair = S.topoForPair || {};
            S.topoForPair[key] = r.topology_id;
            var topoId = r.topology_id;
            // PER-TUNNEL weights (phase-10 fix): one POST per tunnel with
            // tunnel_id — never a pair-level policy (which overwrote the
            // first tunnel instance and 30/30-split the real servers).
            var tw = S.tw[key] || distributeWeight(S.weights[fr.id] || 1, p.k);
            var tunnels = (r.tunnels || []).slice(0, tw.length);
            var chainW = Promise.resolve();
            tunnels.forEach(function (tn, i) {
              chainW = chainW.then(function () {
                // per-TUNNEL weight by KEY through the UI contract (§2.10)
                return fetch(base() + 'api/ui/topologies/' + topoId + '/tunnels/' + encodeURIComponent(tn.tunnel_key) + '/weight', {
                  method: 'POST', headers: { 'X-CSRF-Token': csrfToken(), 'Content-Type': 'application/json' },
                  body: JSON.stringify({ weight: tw[i] || 1 })
                }).then(function (r) { return r.json().then(function (jj) { if (!r.ok) { var er = new Error(jj.error || 'HTTP ' + r.status); er.ui = jj.ui; throw er; } return jj; }); });
              });
            });
            return chainW.then(function () {
                // Forwards pointing at this iran server land on this topo.
                var myFwd = S.forwards.filter(function (f) { return f.local === ir.id; });
                var chain2 = Promise.resolve();
                myFwd.forEach(function (f) {
                  chain2 = chain2.then(function () {
                    return api('POST', 'forwards', {
                      topology_id: topoId, local_server_id: ir.id,
                      remote_server_id: fr.id, listen_port: f.port,
                      proto: f.proto, target: f.target, enabled: true
                    });
                  });
                });
                return chain2;
              });
          });
        });
      });
    });
    chain.then(function () {
      S.topoId = firstTopo;
      statusPage();
    }).catch(function (e) { say(e.message, true); });
  }

  // Status page: poll the created topologies (tunnel rows) + the agent
  // runtime (live up/down per tunnel — the overview's agent list carries
  // the runtime, same source the mesh topos tab uses).
  var wizStatusIv = null, wizAgentsIv = null;
  function statusPage() {
    var el = document.getElementById('step-body');
    el.innerHTML = '<div class="card"><b>' + esc(t('created')) + '</b><div id="wiz-tunnels"></div></div>';
    var topoIds = [];
    iranList().forEach(function (ir) {
      foreignList().forEach(function (fr) {
        var key = ir.id + '-' + fr.id;
        if (S.pairs[key]) topoIds.push(S.topoForPair[key]);
      });
    });
    var tick = function () {
      topoIds.forEach(function (tid) {
        api('GET', 'topologies/' + tid).then(function (d) {
          // A newer shape may have re-rendered the page: drop stale ticks.
          if (!document.getElementById('wiz-tunnels') || S.step !== 7) return;
          var rows = (d.tunnels || []).map(function (tn) {
            var st = 'unknown';
            try {
              (agentsRuntime.agents || []).forEach(function (a) {
                (a.runtime || []).forEach(function (rt) { if (rt.tunnel_id === tn.tunnel_key) st = rt.up ? 'up' : 'down'; });
              });
            } catch (e) {}
            var pill = st === 'up' ? 'ok' : (st === 'down' ? 'down' : 'warn');
            return '<tr><td>' + esc(tn.tunnel_key) + '</td><td>' + esc(tn.engine || '') + '</td>' +
              '<td><span class="pill ' + pill + '">' + esc(st) + '</span></td></tr>';
          }).join('');
          var tgt = document.getElementById('wiz-tunnels');
          if (!tgt) return;
          try { tgt.innerHTML = '<table><tr><th>tunnel</th><th>' + esc(t('engine')) + '</th><th>' + esc(t('state')) + '</th></tr>' + rows + '</table>'; } catch (e) {}
        }).catch(function () {});
      });
    };
    var pollAgents = function () {
      agentAPI('GET', 'api/agents').then(function (r) { agentsRuntime.agents = r.agents || r || []; }).catch(function () {});
    };
    pollAgents();
    tick();
    wizStatusIv = setInterval(tick, 3000);
    wizAgentsIv = setInterval(pollAgents, 3000);
    setTimeout(function () { clearInterval(iv); clearInterval(iv2); }, 120000);
  }

  // ---- navigation ---------------------------------------------------------
  function render() {
    renderSteps();
    if (S.step === 1) step1();
    if (S.step === 2) stepServers('iran');
    if (S.step === 3) stepServers('foreign');
    if (S.step === 4) step4();
    if (S.step === 5) step5();
    if (S.step === 6) step6();
    if (S.step === 7) step7();
    document.getElementById('back').disabled = S.step === 1;
  }
  document.getElementById('next').onclick = function () { if (S.step < 7) { S.step++; render(); } };
  document.getElementById('back').onclick = function () { if (S.step > 1) { S.step--; render(); } };
  document.getElementById('lang').onclick = function () {
    LANG = LANG === 'en' ? 'fa' : 'en';
    localStorage.setItem('wiz_lang', LANG);
    document.documentElement.lang = LANG;
    document.documentElement.dir = LANG === 'fa' ? 'rtl' : 'ltr';
    document.getElementById('title').textContent = t('title');
    render();
  };
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'fa' ? 'rtl' : 'ltr';
  document.getElementById('title').textContent = t('title');
  render();
})();
