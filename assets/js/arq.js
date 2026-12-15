/* EntreVias · interações da camada arquitetônica */
(function () {
  // ---- revelação suave ao rolar
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold: .12}) : null;
  document.querySelectorAll('.rz').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); });

  // ---- esquema do circuito (o mesmo da apresentação SR2)
  var cw = document.getElementById('circ');
  if (cw && window.CIRC) {
    cw.innerHTML = window.CIRC.html;
    var noop = function () {}, api = {fx: noop, focus: noop, beacon: noop, labels: noop};
    try { window.CIRC.on(cw, api, {}, function () { return null; }); } catch (e) {}
  }

  // ---- vídeo do protótipo
  var v = document.getElementById('pvv'), bp = document.getElementById('pvp'), bs = document.getElementById('pvs');
  if (v) {
    var sync = function () { bp.textContent = v.paused ? '▶ Assistir' : '❚❚ Pausar'; bs.textContent = v.muted ? '🔇 Som' : '🔊 Som'; };
    bp.onclick = function () { v.paused ? v.play() : v.pause(); };
    bs.onclick = function () { v.muted = !v.muted; if (!v.muted && v.paused) v.play(); sync(); };
    v.onclick = function () { v.paused ? v.play() : v.pause(); };
    v.onplay = v.onpause = sync;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); });
    }, {threshold: .45}).observe(v);
  }

  // ---- acervo de documentos
  var ICO = {
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
    board: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 9h5M7 13h9M15 8l2 2"/></svg>',
    git: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.9-2.3c3-.3 6.1-1.5 6.1-6.6a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.1-.3-3.7 1.4a12.6 12.6 0 0 0-6.6 0C5.8 1.1 4.7 1.4 4.7 1.4a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 3.2 8.6c0 5.1 3.1 6.3 6.1 6.6a3 3 0 0 0-.9 2.3V21"/></svg>',
    page: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 5h16v14H4z"/><path d="M4 9h16M8 13h8M8 16h5"/></svg>'
  };
  var CAT = [['todos', 'Todos'], ['pesquisa', 'Pesquisa'], ['projeto', 'Projeto e engenharia'], ['identidade', 'Identidade visual'], ['cidade', 'Cidade e conectividade'], ['codigo', 'Código'], ['apresentacoes', 'Apresentações'], ['processo', 'Processo']];
  var FG = 'https://www.figma.com/board/';
  var D = [
    {c: 'pesquisa', t: 'Referências Globais em Paradas Inteligentes', ty: 'PDF · 20 páginas · 1,9 MB', d: 'Seul, Barcelona, SEEDiA, Dubai e Paris: o que funciona, o que adaptar ao clima do Recife e as prioridades do MVP.', th: 'assets/img/docs/referencias-globais-paradas-inteligentes.webp', href: 'documentos/referencias-globais-paradas-inteligentes.pdf', dl: 1},
    {c: 'pesquisa', t: 'Paradas do Brasil', ty: 'Google Docs', d: 'Referências brasileiras, como a “Super parada” de Santa Cruz do Sul.', ic: 'page', href: 'https://docs.google.com/document/d/1tNMAbjKDJunvVdQI95wSDCMPzawu0N5er3F8gl8tlEc/edit?usp=sharing'},
    {c: 'projeto', t: 'Memorial Descritivo e Técnico', ty: 'PDF · 7 páginas · 112 KB', d: 'Escala 1:8, dimensões do protótipo e da parada real, materiais e o plano do orçamento.', th: 'assets/img/docs/memorial-descritivo-e-tecnico.webp', href: 'documentos/memorial-descritivo-e-tecnico.pdf', dl: 1},
    {c: 'projeto', t: 'Simulação de Orçamento da Parada em Escala Real', ty: 'PDF · 6 páginas · 97 KB', d: 'Materiais e custos estimados para construir a parada (média de R$ 120 mil por unidade). É apenas uma simulação: a obra real pode variar conforme o local de instalação, o tamanho ideal e o quanto o projeto for seguido à risca.', th: 'assets/img/docs/simulacao-orcamento-parada-escala-real.webp', href: 'documentos/simulacao-orcamento-parada-escala-real.pdf', dl: 1},
    {c: 'projeto', t: 'Canvas de Modelagem Prática', ty: 'Figma', d: 'As necessidades do projeto reunidas num só quadro, antes do protótipo.', ic: 'board', href: FG + 'SlCDOWFM2q4yNcaABIyq0P/Canvas-de-Modelagem-Ponto-Arretado'},
    {c: 'identidade', t: 'Manual de Identidade Visual', ty: 'PDF · 24 páginas · 7,6 MB', d: 'Placas com o nome, símbolo do passageiro e todas as variações de cor da marca.', th: 'assets/img/docs/identidade-visual-entrevias.webp', href: 'documentos/identidade-visual-entrevias.pdf', dl: 1},
    {c: 'identidade', t: 'Construção da logomarca', ty: 'Página do site', d: 'Da estampa do banco do ônibus à marca final, fase por fase.', th: 'assets/img/identidade/simbolo_principal.png', dark: 1, href: 'logomarca.html', same: 1},
    {c: 'cidade', t: 'Wi-Fi Conecta Recife', ty: 'PDF · 1 página · 56 KB', d: 'A iniciativa da Prefeitura do Recife e a possibilidade de levar conectividade às paradas.', th: 'assets/img/docs/wifi-conecta-recife.webp', href: 'documentos/wifi-conecta-recife.pdf', dl: 1},
    {c: 'codigo', t: 'Repositório do site', ty: 'GitHub', d: 'O código-fonte deste site da EntreVias.', ic: 'git', href: 'https://github.com/Lorenaohana5/site_entrevias'},
    {c: 'codigo', t: 'Repositório do projeto', ty: 'GitHub', d: 'O código do projeto da parada inteligente EntreVias.', ic: 'git', href: 'https://github.com/Gabriel-Andradee/Entre-Vias'},
    {c: 'apresentacoes', t: 'Apresentação SR2 interativa', ty: 'Página interativa · 38 telas', d: 'O fechamento do ciclo: pesquisa, identidade, engenharia, protótipo e vídeo.', th: 'assets/img/sr2_capa.webp', cover: 1, href: 'apresentacao/sr2.html'},
    {c: 'apresentacoes', t: 'Vídeo do protótipo', ty: 'Vídeo MP4 · 22 s', d: 'A maquete em escala 1:8 com luzes, totem e vidro vazado.', th: 'assets/video/poster.jpg', cover: 1, href: 'assets/video/prototipo.mp4', dl: 1},
    {c: 'apresentacoes', t: 'Status Report 1', ty: 'Canva', d: 'Slides com todo o processo percorrido até o SR1.', ic: 'page', href: 'https://www.canva.com/design/DAHVjQlOl3M/view'},
    {c: 'processo', t: 'Desk Research', ty: 'Figma', d: 'Dados, artigos, vídeos e podcasts sobre a mobilidade no Recife.', ic: 'board', href: FG + 'rgLzEVJHPmo61N4jiVD5z5/Desk-Research---Grupo-11'},
    {c: 'processo', t: 'Máquina do Tempo', ty: 'Figma', d: 'As transformações do tema, a situação atual e as projeções para a cidade.', ic: 'board', href: FG + 'eoMpLXZA8FjquVbnOlXthP/M%C3%A1quina-do-Tempo---Grupo-11'},
    {c: 'processo', t: 'Canvas do Problema Cabeludo', ty: 'Figma', d: 'Causas, impactos e o público mais afetado.', ic: 'board', href: FG + 'bKP3Dy8rH7c3RPocpAssnY/Modelo---Canvas-do-Problema-Cabeludo'},
    {c: 'processo', t: 'Benchmarking', ty: 'Figma', d: 'Soluções parecidas, referências e oportunidades.', ic: 'board', href: FG + 'IkMosPnyDIXaHxz1rkfGau/Benchmarking'}
  ];
  var box = document.getElementById('docs'), bar = document.getElementById('mf2');
  if (box && bar) {
    box.innerHTML = D.map(function (d, i) {
      var code = 'DOC-' + String(i + 1).padStart(2, '0'), ext = !d.same && !/^documentos\//.test(d.href) && !/^assets\//.test(d.href);
      var th = d.th ? '<div class="th"' + (d.dark ? ' style="background:radial-gradient(circle at 50% 40%,#164f86,#0a2d5c)"' : '') + '><img loading="lazy" src="' + d.th + '" alt=""' + (d.cover ? ' style="max-width:100%;max-height:100%;width:100%;height:100%;object-fit:cover;transform:none;box-shadow:none"' : '') + '><span class="code">' + code + '</span></div>'
        : '<div class="th lk">' + ICO[d.ic] + '<span class="code">' + code + '</span></div>';
      var open = '<a class="pri" href="' + d.href + '"' + (d.same ? '' : ' target="_blank" rel="noopener"') + '>' + (d.same ? 'Abrir →' : 'Abrir ↗') + '</a>';
      var dl = d.dl ? '<a href="' + d.href + '" download>Baixar</a>' : '';
      return '<article class="doc" data-c="' + d.c + '">' + th + '<div class="bd"><span class="ty">' + d.ty + '</span><h3>' + d.t + '</h3><p>' + d.d + '</p><div class="ac">' + open + dl + '</div></div></article>';
    }).join('');
    bar.innerHTML = CAT.map(function (c, i) {
      var n = c[0] === 'todos' ? D.length : D.filter(function (d) { return d.c === c[0]; }).length;
      return '<button type="button" data-c="' + c[0] + '"' + (i ? '' : ' class="on"') + '><em>' + String(n).padStart(2, '0') + '</em>' + c[1] + '</button>';
    }).join('');
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      bar.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
      box.querySelectorAll('.doc').forEach(function (el) { el.classList.toggle('hide', b.dataset.c !== 'todos' && el.dataset.c !== b.dataset.c); });
    });
  }
})();

/* controles discretos da vitrine */
(function () {
  var click = function (id) { var b = document.getElementById(id); if (b) b.click(); };
  var bN = document.getElementById('evN'), bS = document.getElementById('evS');
  if (bN) bN.onclick = function () { click('bN'); bN.classList.toggle('on'); bN.textContent = bN.classList.contains('on') ? '☀ Modo dia' : '☾ Modo noite'; };
  if (bS) bS.onclick = function () { click('bS'); bS.classList.toggle('on'); clearTimeout(bS._t); if (bS.classList.contains('on')) bS._t = setTimeout(function () { bS.classList.remove('on'); }, 12000); };
  // sensor de presença: uma pessoa chega, a luz acende
  var bP = document.getElementById('evP'), sen = document.getElementById('evSen'), s1 = document.getElementById('s1'), bP0 = document.getElementById('bP');
  if (bP) bP.onclick = function () {
    var g = document.querySelector('#parada .spinb'); if (g && g.getAttribute('aria-pressed') === 'true') g.click();
    click('bP');
  };
  setInterval(function () {
    if (!sen || !s1) return; var on = /detectada/.test(s1.textContent);
    sen.classList.toggle('on', on); sen.querySelector('b').textContent = on ? 'presença detectada · luz acesa' : 'aguardando';
    if (bP && bP0) bP.textContent = /sai/.test(bP0.textContent) ? 'Pessoa sai da parada' : 'Simular presença';
  }, 250);
  // a parada gira devagar, como produto em vitrine (o botão Girar pausa)
  var t = 0, iv = setInterval(function () { var g = document.querySelector('#parada .spinb'); if (g) { clearInterval(iv); if (g.getAttribute('aria-pressed') !== 'true') g.click(); } else if (++t > 40) clearInterval(iv); }, 250);
})();
