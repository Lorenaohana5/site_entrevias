// ================================================================ circuito interno da parada: duas partes, dois Arduino UNO (esquema ilustrativo)
(function () {
  const N = {
    power: {x: 214, y: 4, w: 172, h: 42, t: 'Alimentação', s: 'solar + bateria · previsto', pr: 1, cam: 'roof', a: 'CO-8#0',
      d: '<b>Alimentação.</b> Painel solar e bateria fornecem energia ao circuito. Geração prevista.'},
    sensor: {x: 6, y: 66, w: 156, h: 62, t: 'Sensor ultrassônico', s: 'mede a proximidade', cam: 'sens', a: 'sensor',
      d: '<b>Sensor ultrassônico.</b> No forro, sobre a área de espera. Mede a distância de quem se aproxima; com ela, o Arduino ajusta a iluminação.'},
    sos: {x: 6, y: 148, w: 156, h: 62, t: 'Botão de emergência', s: 'tampa de acrílico', cam: 'sos', a: 'EM-4',
      d: '<b>Botão de emergência.</b> Ao lado do totem, protegido por uma tampa de acrílico. Ao ser apertado, o Arduino dispara o alarme sonoro e visual.'},
    board: {x: 214, y: 66, w: 172, h: 150, t: 'Arduino UNO', s: 'parte 1 · controle da parada', cam: 'tech', a: 'TO-5', uno: 1,
      d: '<b>Arduino UNO · parte 1.</b> Controla a parada: lê o sensor ultrassônico e o botão, comanda os LEDs RGB, os LEDs padrão e os dois alto-falantes.'},
    ledA: {x: 438, y: 50, w: 156, h: 62, t: 'LEDs padrão', s: '3 de alto brilho · forro', cam: 'led', a: 'ledA',
      d: '<b>LEDs padrão.</b> Três LEDs de alto brilho na frente do forro. Fazem a iluminação dinâmica: ficam mais fortes conforme o usuário se aproxima.'},
    rgb: {x: 438, y: 122, w: 156, h: 62, t: 'LEDs RGB', s: '2 no forro · cor de estado', cam: 'led', a: 'ledRGB',
      d: '<b>LEDs RGB.</b> Dois LEDs no fundo do forro. Mudam de cor e piscam em vermelho no alarme visual.'},
    spk: {x: 438, y: 194, w: 156, h: 62, t: '2 alto-falantes', s: 'alarme sonoro', cam: 'totem', a: 'audio',
      d: '<b>Dois alto-falantes.</b> Fazem o alarme sonoro quando o botão de emergência é acionado.'},
    uno2: {x: 6, y: 314, w: 172, h: 120, t: 'Arduino UNO', s: 'parte 2 · isolado', cam: 'totem', a: 'TO-5', uno: 1,
      d: '<b>Arduino UNO · parte 2.</b> Isolado do controle da parada, cuida só da tela touch do totem interativo.'},
    totem: {x: 214, y: 314, w: 172, h: 120, t: 'Tela touch do totem', s: 'interface EntreVias', cam: 'totem', a: 'TO-5',
      d: '<b>Tela touch do totem.</b> Mostra a interface EntreVias e recebe os toques do usuário.'},
    fn: {x: 422, y: 304, w: 172, h: 140, t: 'Funções do totem', s: '', cam: 'totem', a: 'TO-5',
      d: '<b>Funções do totem.</b> Escolher um ônibus, ver o trajeto, a posição atual e o tempo de chegada, junto do mapa de paradas de ônibus do Recife e arredores.'}
  };
  const W = {
    wP: ['M300 46 V66', '', 0, 0, 'power', 'board'],
    wS: ['M162 97 H214', 'trig · echo', 165, 89, 'sensor', 'board'],
    wB: ['M162 179 H214', 'digital', 167, 171, 'sos', 'board'],
    wL: ['M386 100 H412 V81 H438', 'PWM', 393, 92, 'board', 'ledA'],
    wR: ['M386 145 H412 V153 H438', 'PWM RGB', 390, 137, 'board', 'rgb'],
    wK: ['M386 190 H412 V225 H438', 'áudio', 392, 182, 'board', 'spk'],
    wT: ['M178 374 H214', 'touch', 182, 366, 'uno2', 'totem'],
    wF: ['M386 374 H422', 'tela', 391, 366, 'totem', 'fn']
  };
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  let svg = '<svg viewBox="0 0 600 450" role="img" aria-label="Esquema do circuito interno da parada, em duas partes">';
  svg += '<line x1="6" y1="282" x2="594" y2="282" stroke="#c9d3db" stroke-dasharray="4 5"/>' +
    '<text x="6" y="276" style="font-size:10.5px;font-weight:700;fill:#0b6b66;letter-spacing:.04em">PARTE 1 · CONTROLE DA PARADA</text>' +
    '<text x="6" y="300" style="font-size:10.5px;font-weight:700;fill:#0b6b66;letter-spacing:.04em">PARTE 2 · TOTEM INTERATIVO</text>';
  Object.entries(W).forEach(([k, w]) => { svg += '<path class="w' + (N[w[4]].pr ? ' pr' : '') + '" id="' + k + '" d="' + w[0] + '"/>'; });
  Object.entries(W).forEach(([k, w]) => { if (!w[1]) return; const tw = w[1].length * 5.1 + 10;
    svg += '<g><rect class="pinb" x="' + (w[2] - 4) + '" y="' + (w[3] - 9) + '" width="' + tw + '" height="14" rx="7"/><text class="pin" x="' + (w[2] + 1) + '" y="' + (w[3] + 1) + '">' + esc(w[1]) + '</text></g>'; });
  Object.entries(N).forEach(([k, n]) => {
    if (n.uno) {
      let pins = '';
      const nTop = Math.floor((n.w - 32) / 10), nBot = Math.floor((n.w - 52) / 10);
      for (let i = 0; i < nTop; i++) pins += '<rect x="' + (n.x + 16 + i * 10) + '" y="' + (n.y + 8) + '" width="6" height="6" rx="1" fill="#e9c46a"/>';
      for (let i = 0; i < nBot; i++) pins += '<rect x="' + (n.x + 26 + i * 10) + '" y="' + (n.y + n.h - 14) + '" width="6" height="6" rx="1" fill="#e9c46a"/>';
      const cy = n.y + n.h / 2;
      svg += '<g class="nd board" data-n="' + k + '" tabindex="0"><rect class="bx" x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="12" style="fill:#0b5f5b;stroke:#0b5f5b"/>' + pins +
        '<rect x="' + (n.x - 6) + '" y="' + (n.y + 22) + '" width="22" height="24" rx="3" fill="#b8c3c9"/>' +
        '<rect x="' + (n.x + n.w - 52) + '" y="' + (cy - 30) + '" width="36" height="36" rx="4" fill="#0a2d33"/>' +
        '<text class="t1" x="' + (n.x + 16) + '" y="' + (cy + 24) + '" style="fill:#fff;font-size:14px;letter-spacing:.06em">ARDUINO UNO</text>' +
        '<text class="t2" x="' + (n.x + 16) + '" y="' + (cy + 38) + '" style="fill:#bff1ea">' + esc(n.s) + '</text></g>';
      return;
    }
    let ic = '';
    if (k === 'ledA') ic = [0, 1, 2].map(i => '<circle class="led la" cx="' + (n.x + 20 + i * 18) + '" cy="' + (n.y + 48) + '" r="6" fill="#e3e8ec"/>').join('');
    if (k === 'rgb') ic = [0, 1].map(i => '<circle class="led lr" cx="' + (n.x + 20 + i * 18) + '" cy="' + (n.y + 48) + '" r="6" fill="#e3e8ec"/>').join('');
    if (k === 'spk') ic = [0, 1].map(i => '<g class="spkI"><circle cx="' + (n.x + 20 + i * 22) + '" cy="' + (n.y + 48) + '" r="7" fill="#e3e8ec"/><circle cx="' + (n.x + 20 + i * 22) + '" cy="' + (n.y + 48) + '" r="2.5" fill="#9aa8b3"/></g>').join('');
    if (k === 'totem') ic = '<rect x="' + (n.x + 12) + '" y="' + (n.y + 46) + '" width="' + (n.w - 24) + '" height="62" rx="5" fill="#0a2d5c"/><text x="' + (n.x + 20) + '" y="' + (n.y + 62) + '" style="fill:#fff;font-size:9.5px;font-weight:600">Escolha seu ônibus</text>' +
      ['302', '337', '671'].map((l, i) => '<rect class="bsel" data-i="' + i + '" x="' + (n.x + 20 + i * 44) + '" y="' + (n.y + 70) + '" width="38" height="16" rx="4" fill="#1f4fb4"/><text x="' + (n.x + 39 + i * 44) + '" y="' + (n.y + 82) + '" text-anchor="middle" style="fill:#fff;font-size:9.5px;font-weight:700">' + l + '</text>').join('') +
      '<text class="tmsg" x="' + (n.x + 20) + '" y="' + (n.y + 100) + '" style="fill:#8fe3d6;font-size:9px">toque numa linha</text>';
    if (k === 'fn') ic = ['Escolher um ônibus', 'Ver o trajeto', 'Posição atual', 'Tempo de chegada', 'Mapa de paradas do Recife'].map((x, i) =>
      '<text class="t2 fni" x="' + (n.x + 14) + '" y="' + (n.y + 44 + i * 19) + '">✓  ' + esc(x) + '</text>').join('');
    svg += '<g class="nd' + (n.pr ? ' pr' : '') + '" data-n="' + k + '" tabindex="0"><rect class="bx" x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="12"/>' +
      '<text class="t1" x="' + (n.x + 12) + '" y="' + (n.y + 21) + '">' + esc(n.t) + '</text>' + (n.s ? '<text class="t2" x="' + (n.x + 12) + '" y="' + (n.y + 35) + '">' + esc(n.s) + '</text>' : '') + ic + '</g>';
  });
  svg += '</svg>';
  const SCN = {
    pres: {t: 'Usuário se aproxima', on: ['wP', 'wS', 'wL', 'wR'], nodes: ['sensor', 'board', 'ledA', 'rgb'], la: '#ffe9a8', lr: '#22c55e', ramp: true,
      fx: {leds: 1, rgb: 0x22c55e, blink: false}, cam: 'circ',
      steps: ['O sensor ultrassônico mede a distância de quem se aproxima.', 'O Arduino UNO da parte 1 recebe a medida.', 'Iluminação dinâmica: quanto mais perto, mais fortes ficam os LEDs padrão.', 'Os LEDs RGB indicam que há alguém na parada.']},
    sos: {t: 'Emergência', al: ['wB', 'wR', 'wK', 'wL'], on: ['wP'], nodesOn: ['board', 'ledA'], alN: ['sos', 'rgb', 'spk'], la: '#fff4d6', lr: '#ff2a2a', blink: true,
      fx: {leds: 1, rgb: 0xff2a2a, blink: true}, cam: 'sos',
      steps: ['A tampa de acrílico é levantada e o botão é apertado.', 'O Arduino UNO da parte 1 entra em modo de alarme.', 'Alarme visual: os LEDs RGB piscam em vermelho e os LEDs padrão ficam no máximo.', 'Alarme sonoro: os dois alto-falantes são acionados.']},
    bus: {t: 'Escolher um ônibus', on: ['wT', 'wF'], nodes: ['uno2', 'totem', 'fn'], msg: '302 · trajeto, posição e chegada',
      fx: {leds: 0, rgb: null, blink: false}, cam: 'totem',
      steps: ['O usuário toca numa linha na tela do totem.', 'O Arduino UNO da parte 2, isolado, lê o toque.', 'A tela mostra o trajeto, a posição atual e o tempo de chegada do ônibus.', 'Tudo junto do mapa de paradas do Recife e arredores.']}
  };
  let blinkT = null, rampT = null;
  window.CIRC = {
    html: '<div class="cx">' + svg + '<div class="sc">' + Object.entries(SCN).map(([k, s]) => '<button data-s="' + k + '">' + s.t + '</button>').join('') + '<button data-s="off">Desligar</button></div><div class="cxi" id="cxi">Escolha uma situação ou toque num componente do esquema.</div></div>',
    on(p, api, CAMS, L) {
      const $ = s => p.querySelector(s), all = s => p.querySelectorAll(s), info = $('#cxi');
      const alive = () => document.body.contains(p) && p.querySelector('.cx');
      const reset = () => { all('.w').forEach(w => w.classList.remove('on', 'al')); all('.nd').forEach(n => n.classList.remove('on', 'al', 'sel'));
        all('.led').forEach(c => { c.setAttribute('fill', '#e3e8ec'); c.style.opacity = 1; }); all('.spkI circle:first-child').forEach(c => c.setAttribute('fill', '#e3e8ec'));
        all('.bsel').forEach(r => r.setAttribute('fill', '#1f4fb4')); $('.tmsg').textContent = 'toque numa linha';
        clearInterval(blinkT); clearInterval(rampT); blinkT = rampT = null; };
      all('.sc button').forEach(b => b.onclick = () => {
        all('.sc button').forEach(x => x.classList.toggle('on', x === b)); reset(); const s = SCN[b.dataset.s];
        if (!s) { api.fx({leds: 0, rgb: null, blink: false}); api.focus(null, CAMS.tech, []); info.innerHTML = 'Circuito em repouso.'; return; }
        (s.on || []).forEach(id => $('#' + id).classList.add('on')); (s.al || []).forEach(id => $('#' + id).classList.add('al'));
        (s.nodes || []).concat(s.nodesOn || []).forEach(n => $('[data-n="' + n + '"]').classList.add('on')); (s.alN || []).forEach(n => $('[data-n="' + n + '"]').classList.add('al'));
        if (s.la) all('.la').forEach(c => c.setAttribute('fill', s.la));
        const paint = v => all('.lr').forEach(c => c.setAttribute('fill', v && s.lr ? s.lr : '#e3e8ec')); paint(1);
        if (s.alN && s.alN.includes('spk')) all('.spkI circle:first-child').forEach(c => c.setAttribute('fill', '#ffb4b4'));
        if (s.blink) { let k = 1; blinkT = setInterval(() => { if (!alive()) { clearInterval(blinkT); return; } k = !k; paint(k); }, 380); }
        if (s.ramp) { let v = .1; api.fx(Object.assign({}, s.fx, {leds: v})); all('.la').forEach(c => c.style.opacity = v);
          rampT = setInterval(() => { if (!alive()) { clearInterval(rampT); return; } v = Math.min(1, v + .045); api.fx({leds: v}); all('.la').forEach(c => c.style.opacity = .25 + v * .75); if (v >= 1) clearInterval(rampT); }, 90); }
        else api.fx(s.fx);
        if (s.msg) { $('.bsel[data-i="0"]').setAttribute('fill', '#0f8f8a'); $('.tmsg').textContent = s.msg; }
        api.focus(null, CAMS[s.cam], []);
        info.innerHTML = '<b>' + s.t + '</b><ol>' + s.steps.map(x => '<li>' + x + '</li>').join('') + '</ol>';
      });
      all('.nd').forEach(g => { const go = () => { const n = N[g.dataset.n]; all('.nd').forEach(x => x.classList.toggle('sel', x === g));
          info.innerHTML = n.d; api.focus(null, CAMS[n.cam], n.uno ? [] : [L(n.a, n.t, '', 110, -60)]); };
        g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; });
    }
  };
})();
