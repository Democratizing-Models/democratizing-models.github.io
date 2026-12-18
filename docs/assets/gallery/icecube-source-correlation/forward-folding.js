(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  byId('ice-tracks').innerHTML = `<label>Search radius <input type="range" id="radius" min="2" max="15" value="6"> <output id="degrees"></output></label>
  <svg id="sky" viewBox="0 0 720 260" role="img" aria-label="Full sky in right ascension and sine of declination. Selected track in orange."></svg>
  <p id="counts" aria-live="polite"></p>
  <p>Select a row by track number. The offset ψ is computed from the coordinates. The error σ comes from the reconstruction.</p>
  <div class="ice-scroll">
  <table class="ice-table" aria-label="Tracks inside the search radius">
  <thead><tr><th>Track</th><th>RA (°)</th><th>Dec (°)</th><th>ψ (°)</th><th>σ (°)</th><th>log₁₀(E<sub>rec</sub>/GeV)</th></tr></thead>
  <tbody id="rows"></tbody>
  </table>
  </div>
  `;
  byId('ice-background').innerHTML = `<p id="belt" aria-live="polite"></p>
  <p>Each row below spans one decade in energy. Compare counts in the full blue strip with the prediction for a source at the cross. The highlighted bin contains the selected track.</p>

  <table class="ice-table" aria-label="Energy distributions in the selected belt and signal model">
  <thead><tr><th>Reconstructed<br>energy (TeV)</th><th>Belt<br>count</th><th>Belt<br>share</th><th>Folded<br>signal share</th></tr></thead>
  <tbody id="comparison"></tbody>
  </table>
  `;
  byId('ice-fold').innerHTML = `
    <label>Source spectral index γ <input type="range" id="gamma" min="1.5" max="3.5" value="2.5" step=".1"> <output id="index"></output></label>
    <div class="ice-scroll">
      <table class="ice-table" aria-label="Acceptance and energy migration">
        <thead>
          <tr><th></th><th colspan="4">True neutrino energy (TeV)</th><th></th></tr>
          <tr id="ice-edges"></tr>
        </thead>
        <tbody id="weights"></tbody>
        <tbody>
          <tr><th>Reco. (TeV)</th><th colspan="4">Migration probability</th><th>Signal</th></tr>
        </tbody>
        <tbody id="response"></tbody>
      </table>
    </div>
    <p id="ice-selection"></p>
    <div id="calculation" aria-live="polite"></div>`;
  const rad = Math.PI / 180;
  const edges = [0.1, 1, 10, 100, 1000];
  const area = [0.01, 0.12, 0.6, 1];
  // Each column is a conditional distribution at fixed true energy.
  const migration = [
    [0.95, 0.35, 0.05, 0],
    [0.05, 0.60, 0.35, 0.05],
    [0, 0.05, 0.55, 0.35],
    [0, 0, 0.05, 0.60]
  ];
  const sum = values => values.reduce((a, b) => a + b, 0);
  const normalize = values => values.map(v => v / sum(values));
  const percent = v => (v > 0 && v < 0.00005 ? (100 * v).toExponential(1) : (100 * v).toFixed(2)) + '%';
  const binName = k => edges[k] + '–' + edges[k + 1];
  let seed = 17;
  function random() {
    seed = 16807 * seed % 2147483647;
    return seed / 2147483647;
  }
  function track(ra, dec, sigma, x) {
    const u = Math.sin(dec * rad);
    const psi = Math.acos(Math.cos(dec * rad) * Math.cos((ra - 180) * rad)) / rad;
    return {ra, dec, sigma, x, u, psi, belt: Math.floor((u + 1) * 5), bin: Math.floor(x) - 2};
  }
  const events = [
    track(181.2, 0.5, 0.8, 3.25), track(178.8, 0.5, 1.6, 4.31),
    track(180.4, -1.2, 0.6, 2.67), track(177, -2, 1, 3.91),
    track(184, 3, 0.7, 4.53), track(182, 7, 1.2, 3.12)
  ];
  for (let i = 0; i < 600; i++) {
    const u = 2 * random() - 1;
    events.push(track(360 * random(), Math.asin(u) / rad, 0.3 + random(), 2 + 4 * random() ** (2.5 + u)));
  }
  let selected = events[0];
  let outputBin = selected.bin;
  byId('ice-edges').innerHTML = '<th>Input</th>' +
    area.map((_, j) => '<th>' + binName(j) + '</th>').join('') + '<th></th>';
  for (const [k, probabilities] of migration.entries()) {
    const row = byId('response').insertRow();
    row.innerHTML = `<th><button aria-label="Inspect ${binName(k)} TeV">${binName(k)}</button></th>` +
      probabilities.map(p => `<td style="background:rgba(30,139,184,${p * 0.62})">${p.toFixed(2)}</td>`).join('') +
      '<td></td>';
    row.querySelector('button').onclick = () => {
      outputBin = k;
      fold();
    };
  }
  function selectTrack(event) {
    selected = event;
    outputBin = event.bin;
    render();
    byId('rows').querySelector('[aria-pressed=true]').focus({preventScroll: true});
  }
  function render() {
    const radius = Number(byId('radius').value);
    const nearby = events.filter(e => e.psi <= radius);
    if (!nearby.includes(selected)) {
      selected = nearby[0];
      outputBin = selected.bin;
    }
    const belt = events.filter(e => e.belt === selected.belt);
    const low = selected.belt / 5 - 1;
    byId('degrees').value = radius + '°';
    byId('counts').textContent = nearby.length + ' of ' + events.length + ' tracks inside the circle. Orange marks track ' + (events.indexOf(selected) + 1) + '.';
    // Equal-area projection. The great-circle cut projects to a curved boundary.
    const boundary = Array.from({length: 120}, (_, i) => {
      const t = i * Math.PI / 60;
      const longitude = Math.atan(Math.tan(radius * rad) * Math.cos(t)) / rad;
      return [360 + 1.8 * longitude, 120 - 100 * Math.sin(radius * rad) * Math.sin(t)];
    });
    byId('sky').innerHTML = `
      <rect x="36" width="648" y="${100 - 100 * low}" height="20" fill="#acd7ed"/>
      <path d="M36 20V220H684" stroke="#17364b" fill="none"/>
      <text x="5" y="25">+1</text><text x="8" y="222">−1</text>
      <text transform="translate(24 140) rotate(-90)">sin δ</text>
      <text x="36" y="244">0°</text><text x="360" y="244" text-anchor="middle">Right ascension · 180°</text><text x="648" y="244">360°</text>
      ${events.map(e => `<circle cx="${36 + e.ra * 1.8}" cy="${120 - 100 * e.u}" r="1.6" fill="#30597c"/>`).join('')}
      <polygon points="${boundary.join(' ')}" fill="none" stroke="#00604d" stroke-width="2"/>
      <path d="M352 120h16M360 112v16" stroke="black" stroke-width="2"/>
      <circle cx="${36 + selected.ra * 1.8}" cy="${120 - 100 * selected.u}" r="4" fill="#d84c00" stroke="white"/>`;
    byId('rows').replaceChildren();
    for (const e of nearby) {
      const row = byId('rows').insertRow();
      row.innerHTML = `<th><button aria-pressed="${e === selected}">${events.indexOf(e) + 1}</button></th>` +
        [e.ra, e.dec, e.psi, e.sigma, e.x].map(v => '<td>' + v.toFixed(2) + '</td>').join('');
      row.querySelector('button').onclick = () => selectTrack(e);
    }
    byId('belt').textContent = `The belt ${low.toFixed(1)} ≤ sin δ < ${(low + 0.2).toFixed(1)} contains ${belt.length} tracks. Of these, ${belt.filter(e => e.bin === selected.bin).length} fall in the selected energy bin.`;
    fold();
  }
  function fold() {
    const belt = events.filter(e => e.belt === selected.belt);
    const gamma = Number(byId('gamma').value);
    byId('index').value = gamma.toFixed(1);
    const integral = e => e ** (1 - gamma) / (1 - gamma);
    const flux = normalize(area.map((_, j) => integral(edges[j + 1]) - integral(edges[j])));
    const accepted = normalize(area.map((a, j) => a * flux[j]));
    const products = migration.map(row => row.map((p, j) => p * accepted[j]));
    const signal = products.map(sum);
    byId('comparison').innerHTML = signal.map((s, k) => {
      const n = belt.filter(e => e.bin === k).length;
      const label = k === selected.bin ? '<mark>' + binName(k) + '</mark>' : binName(k);
      return `<tr><th>${label}</th><td>${n}</td><td class="bar" style="--width:${100 * n / belt.length}%">${percent(n / belt.length)}</td><td class="bar" style="--width:${100 * s}%">${percent(s)}</td></tr>`;
    }).join('');
    const bar = (value, label) =>
      `<td class="bar" style="--width:${100 * value}%">${label}</td>`;
    function weights(label, values, format) {
      return `<tr><th>${label}</th>` +
        values.map(v => bar(v, format(v))).join('') + '<td></td></tr>';
    }
    byId('weights').innerHTML =
      weights('Flux', flux, percent) +
      weights('× Rel. area', area, String) +
      weights('Accepted', accepted, percent);
    for (const [k, row] of Array.from(byId('response').rows).entries()) {
      row.querySelector('button').setAttribute('aria-pressed', k === outputBin);
      row.cells[5].outerHTML = bar(signal[k], percent(signal[k]));
    }
    byId('ice-selection').textContent =
      `Track ${events.indexOf(selected) + 1} falls in ${binName(selected.bin)} TeV. Select any reconstructed bin to inspect its sum.`;
    const terms = migration[outputBin].map((p, j) =>
      `<span>${p.toFixed(2)} × ${percent(accepted[j])}</span>`);
    byId('calculation').innerHTML =
      `<strong>${binName(outputBin)} TeV · folded signal</strong><br>` +
      terms.join(' + ') + ` ≈ <strong>${percent(signal[outputBin])}</strong>`;
  }
  byId('radius').oninput = render;
  byId('gamma').oninput = fold;
  render();
})();
