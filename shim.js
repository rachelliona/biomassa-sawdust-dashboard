/* Minimal stand-in for the Dashboard runtime, so the same page runs from a static folder.
   Loads the CSVs in data/, then runs calcs and drawings. Reads only; nothing is sent anywhere. */
(function () {
  const FILES = { bulanan: 'data/monthly.csv', harian: 'data/harian.csv', mitra: 'data/pengadaan.csv', pj: 'data/pj.csv', pengadaan: 'pengadaan/data/pengadaan.csv', kontrak: 'pengadaan/data/kontrak.csv' };
  const rows = {}, status = {}, calcs = {}, draws = {}, onData = [];
  let ready = false;

  function data(id) {
    if (calcs[id]) {
      if (!ready) return { status: 'loading', data: [] };
      const c = calcs[id];
      if (!c.result) c.result = c.fn(...c.inputs.map((i) => (rows[i] || [])));
      return { status: 'ok', data: c.result };
    }
    if (!ready) return { status: 'loading', data: [] };
    return { status: status[id] || 'missing', data: rows[id] || [] };
  }

  function runDraws(name) {
    const fns = name ? [name] : Object.keys(draws);
    fns.forEach((n) => {
      if (!draws[n]) return;
      document.querySelectorAll('[data-draw="' + n + '"]').forEach((el) => {
        try { draws[n](el); } catch (e) { console.error(n, e); }
      });
    });
  }

  window.dash = {
    colors: null,
    data,
    calc(id, opts) { calcs[id] = { inputs: opts.inputs || [], fn: opts.fn, result: null }; },
    loader() {},
    onData(fn) { onData.push(fn); if (ready) fn(); },
    draw(name, fn) {
      if (typeof fn === 'function') draws[name] = fn;
      if (ready) runDraws(name);
    },
    refresh() {},
    params: () => ({}),
    setParams() {},
    resetParams() {},
    setLink() {}
  };

  Promise.all(Object.entries(FILES).map(([id, url]) =>
    d3.csv(url).then((r) => { rows[id] = r; status[id] = 'ok'; })
      .catch(() => { status[id] = 'error'; })
  )).then(() => {
    for (const k of Object.keys(calcs)) calcs[k].result = null;
    ready = true;
    runDraws();
    onData.forEach((f) => f());
  });

  let t;
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => runDraws(), 150); });
})();
