/* MateQuest — app principal (SPA com rotas por hash, sem dependências) */
(function () {
  'use strict';

  const CHAPTERS = window.CHAPTERS || [];
  const FINAL = window.FINAL_QUESTIONS || [];
  const app = document.getElementById('app');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= Estado (salvo no navegador) ================= */
  const STORE_KEY = 'matequest:v1';
  const state = { name: '', xp: 0, solved: {}, lessons: {}, sims: [] };
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) Object.assign(state, JSON.parse(raw));
  } catch (e) { /* armazenamento indisponível: segue sem salvar */ }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignora */ }
  }

  /* ================= Índice de questões ================= */
  const QMAP = {};
  CHAPTERS.forEach(ch => ch.questions.forEach(q => { q.chapter = ch.id; QMAP[q.id] = q; }));
  FINAL.forEach(q => { q.chapter = 'final'; QMAP[q.id] = q; });
  const chapterById = id => CHAPTERS.find(c => c.id === id);
  const ALL_CHAPTER_QS = CHAPTERS.flatMap(c => c.questions);

  /* ================= Utilidades ================= */
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const level = xp => Math.floor(xp / 100) + 1;
  const solvedCount = list => list.filter(q => state.solved[q.id]).length;
  const fmtTime = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const LETTERS = 'ABCDE';

  /* ================= Mensagens ================= */
  const PRAISE = [
    'Mandou muito bem! 🎉', 'Acertou em cheio! 🎯', 'Isso aí! Cérebro afiado! 🧠',
    'Perfeito! Você está voando! 🚀', 'Show de bola! Continue assim! ⭐', 'Arrasou! 💪',
    'Que orgulho! Resposta certinha! 🏅', 'Uau! Matemática é com você mesmo! ✨'
  ];
  const PRAISE_RETRY = [
    'Agora sim! Viu como você consegue? 🎉', 'Isso! Aprendeu com o erro! 🌱🎯',
    'Boa! Errar e corrigir é o que os craques fazem! 💪'
  ];
  const MOTIVATION = [
    'Errar faz parte de aprender! Leia a explicação com calma e tente de novo. 💪',
    'Quase lá! Todo grande matemático já errou muitas vezes antes de acertar. 🌱',
    'Respira fundo! Entenda o passo a passo abaixo e tente outra vez. Você consegue! 🚀',
    'Não desista! Cada erro te deixa mais perto do acerto. ✨',
    'Tudo bem errar! O importante é entender o porquê. Bora de novo? 🔁'
  ];
  function withName(msg) {
    if (!state.name) return msg;
    return msg.replace(/([!.?])/, `, ${esc(state.name)}$1`);
  }

  /* ================= XP, toast e animações ================= */
  function updateXP() {
    const el = document.getElementById('xpPill');
    if (el) el.innerHTML = `<span aria-hidden="true">⭐</span> Nível ${level(state.xp)} <span class="sep" aria-hidden="true">·</span> ${state.xp} XP`;
  }
  function addXP(amount) {
    const before = level(state.xp);
    state.xp += amount;
    save();
    updateXP();
    const pill = document.getElementById('xpPill');
    if (pill && !reduceMotion) { pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump'); }
    if (level(state.xp) > before) {
      setTimeout(() => { toast(`🆙 Subiu para o nível ${level(state.xp)}!`); bigCelebrate(); }, 600);
    }
  }
  function registerSolve(id, firstTry) {
    if (state.solved[id]) return 0;
    state.solved[id] = firstTry ? 1 : 2;
    const gained = firstTry ? 10 : 5;
    addXP(gained);
    return gained;
  }

  let toastTimer;
  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  // Confete em canvas (sem bibliotecas)
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext('2d');
  let parts = [];
  let running = false;
  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  addEventListener('resize', resizeCanvas);
  resizeCanvas();
  const COLORS = ['#5B4BDB', '#0E9F9E', '#E07A10', '#E0457B', '#22C55E', '#FACC15', '#38BDF8'];
  function confetti(x, y, count = 70, spread = 1) {
    if (reduceMotion) return;
    for (let i = 0; i < count; i++) {
      parts.push({
        x, y,
        vx: (Math.random() - 0.5) * 11 * spread,
        vy: -Math.random() * 10 * spread - 3,
        g: 0.22 + Math.random() * 0.1,
        s: 6 + Math.random() * 6,
        r: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.3,
        c: pick(COLORS),
        life: 0,
        round: Math.random() < 0.4
      });
    }
    if (!running) { running = true; requestAnimationFrame(tick); }
  }
  function tick() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    parts.forEach(p => {
      p.vy += p.g; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life++;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.globalAlpha = Math.max(0, 1 - p.life / 170);
      ctx.fillStyle = p.c;
      if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.s / 2.6, 0, Math.PI * 2); ctx.fill(); }
      else ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      ctx.restore();
    });
    parts = parts.filter(p => p.y < innerHeight + 40 && p.life < 170);
    if (parts.length) requestAnimationFrame(tick);
    else { running = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  function popEmoji(rect, emoji) {
    if (reduceMotion) return;
    const s = document.createElement('span');
    s.className = 'pop-emoji';
    s.textContent = emoji;
    s.style.left = `${rect.left + rect.width / 2}px`;
    s.style.top = `${rect.top}px`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1200);
  }
  function celebrate(el) {
    const r = el.getBoundingClientRect();
    confetti(r.left + r.width / 2, r.top + r.height / 2, 70);
    popEmoji(r, pick(['🎉', '⭐', '🏆', '🤩', '💯', '🚀']));
  }
  function bigCelebrate() {
    confetti(innerWidth * 0.15, innerHeight * 0.7, 110, 1.4);
    confetti(innerWidth * 0.85, innerHeight * 0.7, 110, 1.4);
    setTimeout(() => confetti(innerWidth / 2, innerHeight * 0.45, 160, 1.7), 280);
  }

  /* ================= Cartão de questão (modo treino) =================
   * Acertou: confete + elogio + explicação + XP.
   * Errou: tremida + mensagem de motivação + explicação + botão "Tentar de novo".
   */
  function questionCard(q, { number, onSolved } = {}) {
    const el = document.createElement('article');
    let attempts = 0;

    function paint() {
      el.className = 'qcard';
      const options = shuffle([q.c, ...q.w]);
      el.innerHTML = `
        <div class="qhead">
          <span class="qnum">${number ? `Questão ${number}` : 'Questão'}</span>
          ${q.t ? `<span class="tag">${q.t}</span>` : ''}
          <span class="lvl lvl-${slug(q.n)}">${q.n}</span>
          ${state.solved[q.id] ? '<span class="solved-tag" title="Você já resolveu esta">✔ resolvida</span>' : ''}
        </div>
        <div class="qtext">${q.q}</div>
        ${attempts > 0 ? '<p class="retry-note">🔁 Nova tentativa — as alternativas foram embaralhadas.</p>' : ''}
        <div class="options" role="group" aria-label="Alternativas">
          ${options.map((o, i) => `<button type="button" class="opt" data-i="${i}"><span class="letter">${LETTERS[i]}</span><span class="otext">${o}</span></button>`).join('')}
        </div>
        <div class="feedback" aria-live="polite"></div>`;
      el.querySelectorAll('.opt').forEach(btn =>
        btn.addEventListener('click', () => answer(btn, options[+btn.dataset.i])));
    }

    function answer(btn, value) {
      el.querySelectorAll('.opt').forEach(b => { b.disabled = true; });
      const fb = $('.feedback', el);
      if (value === q.c) {
        const firstTry = attempts === 0;
        btn.classList.add('correct');
        el.classList.add('is-correct');
        const gained = registerSolve(q.id, firstTry);
        fb.innerHTML = `
          <div class="fb fb-ok">
            <div class="fb-title">${withName(firstTry ? pick(PRAISE) : pick(PRAISE_RETRY))}</div>
            ${gained ? `<span class="xp-gain">+${gained} XP</span>` : ''}
            <div class="exp"><b>Por que está certo:</b> ${q.e}</div>
          </div>`;
        celebrate(btn);
        if (onSolved) onSolved(q, firstTry);
      } else {
        attempts++;
        btn.classList.add('wrong');
        el.classList.add('is-wrong');
        if (!reduceMotion) { el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 500); }
        fb.innerHTML = `
          <div class="fb fb-bad">
            <div class="fb-title">${withName(pick(MOTIVATION))}</div>
            <div class="exp"><b>Veja como resolver:</b> ${q.e}</div>
            <p class="fb-hint">Leu a explicação? Agora tente responder de novo — sem olhar a resposta! 😉</p>
            <button type="button" class="btn btn-primary retry">🔁 Tentar de novo</button>
          </div>`;
        $('.retry', fb).addEventListener('click', () => {
          paint();
          const first = $('.opt', el);
          if (first) first.focus();
        });
      }
    }

    paint();
    return el;
  }

  /* ================= Componentes de layout ================= */
  function chapterCard(ch) {
    const n = ch.questions.length;
    const d = solvedCount(ch.questions);
    const pct = Math.round((d / n) * 100);
    return `
      <a class="chapter-card" href="#/cap/${ch.id}" style="--c:${ch.color}">
        <div class="cc-top"><span class="cc-icon" aria-hidden="true">${ch.icon}</span><span class="cc-num">Capítulo ${ch.num}</span></div>
        <h3>${ch.title}</h3>
        <p>${ch.description}</p>
        <div class="cc-meta">${ch.lessons.length} aulas · ${n} questões</div>
        <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Progresso do capítulo ${ch.num}"><span style="width:${pct}%"></span></div>
        <div class="cc-pct">${pct}% concluído</div>
      </a>`;
  }

  /* ================= Telas ================= */
  function home() {
    const total = ALL_CHAPTER_QS.length + FINAL.length;
    const done = Object.keys(state.solved).filter(id => QMAP[id]).length;
    app.innerHTML = `
      <section class="hero">
        <div class="hero-text">
          <span class="eyebrow">Matemática · 8º ano</span>
          <h1>${state.name ? `Bora estudar, ${esc(state.name)}! 🚀` : 'Aprenda matemática no seu ritmo 🚀'}</h1>
          <p>Leia a explicação, resolva os exercícios, ganhe XP e teste o que aprendeu nos simulados. Cada acerto conta — e cada erro ensina!</p>
          ${state.name ? '' : `
          <form class="name-form" id="nameForm">
            <label for="nameInput">Como você quer ser chamado?</label>
            <div class="row">
              <input id="nameInput" maxlength="20" placeholder="Seu nome" autocomplete="given-name" required>
              <button class="btn btn-primary" type="submit">Começar</button>
            </div>
          </form>`}
        </div>
        <div class="hero-stats">
          <div class="stat"><b>${level(state.xp)}</b><span>Nível</span></div>
          <div class="stat"><b>${state.xp}</b><span>XP</span></div>
          <div class="stat"><b>${done}<small>/${total}</small></b><span>Questões resolvidas</span></div>
        </div>
      </section>

      <div class="how">
        <div><span class="how-ic" aria-hidden="true">📘</span><span><b>1. Leia</b> a explicação</span></div>
        <div><span class="how-ic" aria-hidden="true">✏️</span><span><b>2. Pratique</b> logo em seguida</span></div>
        <div><span class="how-ic" aria-hidden="true">📝</span><span><b>3. Faça</b> o simulado</span></div>
        <div><span class="how-ic" aria-hidden="true">🔥</span><span><b>4. Encare</b> o Desafio 50</span></div>
      </div>

      <h2 class="section-title">📚 Apostila</h2>
      <div class="grid chapters">${CHAPTERS.map(chapterCard).join('')}</div>

      <h2 class="section-title">🏆 Treinos e provas</h2>
      <div class="grid tiles">
        <a class="tile" href="#/exercicios" style="--c:#5B4BDB">
          <span class="tile-icon" aria-hidden="true">✏️</span><h3>Banco de exercícios</h3>
          <p>Todas as ${ALL_CHAPTER_QS.length} questões dos capítulos, uma por vez.</p></a>
        <a class="tile" href="#/simulados" style="--c:#0E9F9E">
          <span class="tile-icon" aria-hidden="true">📝</span><h3>Simulados</h3>
          <p>Provas com cronômetro e nota no final. Treine como se fosse prova de verdade.</p></a>
        <a class="tile" href="#/desafio" style="--c:#E0457B">
          <span class="tile-icon" aria-hidden="true">🔥</span><h3>Desafio Final — 50 questões</h3>
          <p>Assuntos misturados, do básico ao estilo ENEM. ${solvedCount(FINAL)}/50 resolvidas.</p></a>
      </div>`;

    const form = $('#nameForm');
    if (form) form.addEventListener('submit', e => {
      e.preventDefault();
      const v = $('#nameInput').value.trim().slice(0, 20);
      if (!v) return;
      state.name = v;
      save();
      home();
      toast(`Bem-vindo(a), ${v}! 👋`);
    });
  }

  function chapterView(id) {
    const ch = chapterById(id);
    if (!ch) return notFound();
    const n = ch.questions.length;
    const d = solvedCount(ch.questions);
    app.innerHTML = `
      <section class="page" style="--c:${ch.color}">
        <nav class="crumbs" aria-label="Você está em"><a href="#/">Apostila</a> <span>›</span> Capítulo ${ch.num}</nav>
        <header class="chapter-hero">
          <span class="cc-icon big" aria-hidden="true">${ch.icon}</span>
          <div>
            <span class="eyebrow">Capítulo ${ch.num}</span>
            <h1>${ch.title}</h1>
            <p>${ch.description}</p>
            <div class="progress light"><span style="width:${Math.round((d / n) * 100)}%"></span></div>
            <small>${d} de ${n} questões resolvidas</small>
          </div>
        </header>
        <h2 class="section-title">Aulas</h2>
        <ol class="lesson-list">
          ${ch.lessons.map((L, i) => {
            const ids = L.sections.flatMap(s => s.quiz || []);
            const ok = ids.length && ids.every(qid => state.solved[qid]);
            const seen = state.lessons[`${ch.id}-${i}`];
            return `<li><a class="lesson-row ${ok ? 'done' : ''}" href="#/aula/${ch.id}/${i}">
              <span class="ln">${ok ? '✔' : i + 1}</span>
              <span class="lr-text"><b>${L.title}</b><small>${ids.length} exercício(s) · ${ok ? 'concluída' : seen ? 'em andamento' : 'não iniciada'}</small></span>
              <span class="arrow" aria-hidden="true">→</span></a></li>`;
          }).join('')}
        </ol>
        <div class="grid tiles two">
          <a class="tile" href="#/exercicios/${ch.id}" style="--c:${ch.color}"><span class="tile-icon" aria-hidden="true">✏️</span><h3>Exercícios do capítulo</h3><p>${n} questões, uma de cada vez.</p></a>
          <a class="tile" href="#/simulado/${ch.id}" style="--c:${ch.color}"><span class="tile-icon" aria-hidden="true">📝</span><h3>Simulado do capítulo</h3><p>10 questões sorteadas, com cronômetro e nota.</p></a>
        </div>
      </section>`;
  }

  function lessonView(id, i) {
    const ch = chapterById(id);
    const L = ch && ch.lessons[i];
    if (!L) return notFound();
    const last = i === ch.lessons.length - 1;
    app.innerHTML = `
      <section class="page lesson" style="--c:${ch.color}">
        <nav class="crumbs" aria-label="Você está em"><a href="#/">Apostila</a> <span>›</span> <a href="#/cap/${ch.id}">Cap. ${ch.num}</a> <span>›</span> Aula ${i + 1}</nav>
        <header class="page-head">
          <span class="eyebrow">Capítulo ${ch.num} · Aula ${i + 1} de ${ch.lessons.length}</span>
          <h1>${L.title}</h1>
        </header>
        <div id="lessonBody"></div>
        <div class="lesson-nav">
          ${i > 0 ? `<a class="btn btn-ghost" href="#/aula/${id}/${i - 1}">← Aula anterior</a>` : `<a class="btn btn-ghost" href="#/cap/${id}">← Capítulo</a>`}
          ${!last ? `<a class="btn btn-primary" href="#/aula/${id}/${i + 1}">Próxima aula →</a>`
                  : `<a class="btn btn-primary" href="#/simulado/${id}">Fazer o simulado do capítulo 📝</a>`}
        </div>
      </section>`;
    const body = $('#lessonBody');
    let qn = 0;
    L.sections.forEach((s, si) => {
      const ex = document.createElement('div');
      ex.className = 'explain';
      ex.innerHTML = `<div class="step-label">📘 Explicação ${L.sections.length > 1 ? si + 1 : ''}</div><div class="prose">${s.html}</div>`;
      body.appendChild(ex);
      if (s.quiz && s.quiz.length) {
        const qb = document.createElement('div');
        qb.className = 'quiz-block';
        qb.innerHTML = `<div class="step-label practice">✏️ Agora é sua vez! <small>${s.quiz.length} exercício(s)</small></div>`;
        s.quiz.forEach(qid => { if (QMAP[qid]) qb.appendChild(questionCard(QMAP[qid], { number: ++qn })); });
        body.appendChild(qb);
      }
    });
    state.lessons[`${id}-${i}`] = 1;
    save();
  }

  function exercisesHub() {
    app.innerHTML = `
      <section class="page">
        <header class="page-head"><span class="eyebrow">Treino</span><h1>✏️ Banco de exercícios</h1>
        <p>Escolha um capítulo. Se errar, leia a explicação e tente de novo — acertando na 1ª tentativa você ganha <b>10 XP</b>, na 2ª em diante, <b>5 XP</b>.</p></header>
        <div class="grid chapters">
          ${CHAPTERS.map(ch => `
            <a class="chapter-card" href="#/exercicios/${ch.id}" style="--c:${ch.color}">
              <div class="cc-top"><span class="cc-icon" aria-hidden="true">${ch.icon}</span><span class="cc-num">Capítulo ${ch.num}</span></div>
              <h3>${ch.title}</h3>
              <div class="cc-meta">${solvedCount(ch.questions)}/${ch.questions.length} resolvidas</div>
              <div class="progress"><span style="width:${Math.round(solvedCount(ch.questions) / ch.questions.length * 100)}%"></span></div>
            </a>`).join('')}
          <a class="chapter-card" href="#/desafio" style="--c:#E0457B">
            <div class="cc-top"><span class="cc-icon" aria-hidden="true">🔥</span><span class="cc-num">Revisão geral</span></div>
            <h3>Desafio Final — 50 questões</h3>
            <div class="cc-meta">${solvedCount(FINAL)}/50 resolvidas</div>
            <div class="progress"><span style="width:${Math.round(solvedCount(FINAL) / 50 * 100)}%"></span></div>
          </a>
        </div>
      </section>`;
  }

  function practiceView({ title, subtitle, questions, color, back, backLabel = '← Voltar' }) {
    let idx = 0;
    app.innerHTML = `
      <section class="page" style="--c:${color}">
        <a class="back" href="${back}">${backLabel}</a>
        <header class="page-head"><h1>${title}</h1><p>${subtitle}</p></header>
        <div class="session-top">
          <div class="progress big"><span id="pbar"></span></div>
          <span id="pcount" class="pcount"></span>
        </div>
        <div class="chips" id="chips" aria-label="Navegar entre questões"></div>
        <div id="slot"></div>
        <div class="session-nav" id="snav">
          <button type="button" class="btn btn-ghost" id="prev">← Anterior</button>
          <button type="button" class="btn btn-primary" id="next">Próxima →</button>
        </div>
      </section>`;
    const chips = $('#chips');
    const slot = $('#slot');
    chips.innerHTML = questions.map((q, i) => `<button type="button" class="chip" data-i="${i}" aria-label="Ir para a questão ${i + 1}">${i + 1}</button>`).join('');
    chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) show(+b.dataset.i); });
    $('#prev').addEventListener('click', () => show(idx - 1));
    $('#next').addEventListener('click', () => (idx < questions.length - 1 ? show(idx + 1) : finish()));

    function refresh() {
      const d = solvedCount(questions);
      $('#pbar').style.width = `${(d / questions.length) * 100}%`;
      $('#pcount').textContent = `${d}/${questions.length} resolvidas`;
      chips.querySelectorAll('.chip').forEach((c, i) => {
        c.classList.toggle('done', !!state.solved[questions[i].id]);
        c.classList.toggle('current', i === idx);
        if (i === idx) c.setAttribute('aria-current', 'step'); else c.removeAttribute('aria-current');
      });
      $('#prev').disabled = idx === 0;
      $('#next').textContent = idx < questions.length - 1 ? 'Próxima →' : 'Concluir ✓';
    }
    function show(i) {
      if (i < 0 || i >= questions.length) return;
      idx = i;
      slot.innerHTML = '';
      slot.appendChild(questionCard(questions[i], { number: i + 1, onSolved: refresh }));
      $('#snav').hidden = false;
      refresh();
      const top = slot.getBoundingClientRect().top;
      if (top < 70 || top > innerHeight * 0.6) {
        window.scrollTo({ top: scrollY + top - 140, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    }
    function finish() {
      const d = solvedCount(questions);
      const all = d === questions.length;
      $('#snav').hidden = true;
      chips.querySelectorAll('.chip').forEach(c => c.classList.remove('current'));
      slot.innerHTML = `
        <div class="result-card">
          <div class="trophy" aria-hidden="true">${all ? '🏆' : '💪'}</div>
          <h2>${all ? withName('Parabéns! Você resolveu todas!') : `Você resolveu ${d} de ${questions.length}`}</h2>
          <p>${all ? 'Que orgulho! Agora faça um simulado para testar o que aprendeu.'
                   : 'Os números sem cor ali em cima são as questões que faltam. Volte nelas e tente de novo — você consegue!'}</p>
          <div class="actions">
            ${!all ? '<button type="button" class="btn btn-primary" id="pending">Ir para a próxima que falta</button>' : ''}
            <a class="btn ${all ? 'btn-primary' : 'btn-ghost'}" href="#/simulados">Ir para os simulados</a>
          </div>
        </div>`;
      if (all) bigCelebrate();
      const p = $('#pending');
      if (p) p.addEventListener('click', () => show(questions.findIndex(q => !state.solved[q.id])));
    }
    const first = questions.findIndex(q => !state.solved[q.id]);
    show(first < 0 ? 0 : first);
  }

  function exercisesChapter(id) {
    const ch = chapterById(id);
    if (!ch) return notFound();
    practiceView({
      title: `✏️ Exercícios — Cap. ${ch.num}: ${ch.title}`,
      subtitle: 'Uma questão por vez. Errou? Leia a explicação e tente de novo!',
      questions: ch.questions,
      color: ch.color,
      back: '#/exercicios'
    });
  }

  function desafio() {
    practiceView({
      title: '🔥 Desafio Final — 50 questões',
      subtitle: 'Assuntos misturados dos três capítulos, do básico ao estilo ENEM. Use os números para pular entre as questões.',
      questions: FINAL,
      color: '#E0457B',
      back: '#/'
    });
  }

  /* ================= Simulados ================= */
  const SIM_CONFIG = () => [
    ...CHAPTERS.map(ch => ({ key: ch.id, title: `Cap. ${ch.num} — ${ch.title}`, n: 10, color: ch.color, icon: ch.icon })),
    { key: 'geral', title: 'Simulado geral — todos os assuntos', n: 20, color: '#E0457B', icon: '🎯' }
  ];

  function simuladosMenu() {
    const hist = state.sims.slice(0, 8);
    app.innerHTML = `
      <section class="page">
        <header class="page-head"><span class="eyebrow">Provas</span><h1>📝 Simulados</h1>
          <p>Funciona como uma prova de verdade: você responde tudo e só vê a correção no final. Tire <b>70% ou mais</b> para ser aprovado! As questões são sorteadas, então cada simulado é diferente.</p></header>
        <div class="grid tiles">
          ${SIM_CONFIG().map(s => `
            <a class="tile" href="#/simulado/${s.key}" style="--c:${s.color}">
              <span class="tile-icon" aria-hidden="true">${s.icon}</span>
              <h3>${s.title}</h3>
              <p>${s.n} questões · ⏱️ cronômetro</p>
              <span class="tile-cta">Começar →</span>
            </a>`).join('')}
        </div>
        <h2 class="section-title">Seus últimos resultados</h2>
        ${hist.length ? `
          <div class="table-wrap"><table class="tbl history">
            <thead><tr><th>Data</th><th>Simulado</th><th>Acertos</th><th>Nota</th><th>Tempo</th></tr></thead>
            <tbody>${hist.map(h => `<tr>
              <td>${new Date(h.date).toLocaleDateString('pt-BR')}</td>
              <td>${esc(h.title)}</td>
              <td>${h.score}/${h.total}</td>
              <td><span class="grade ${h.pct >= 70 ? 'ok' : 'bad'}">${h.pct}%</span></td>
              <td>${fmtTime(h.secs)}</td></tr>`).join('')}</tbody>
          </table></div>` : '<p class="muted">Você ainda não fez nenhum simulado. Que tal começar agora? 💪</p>'}
      </section>`;
  }

  function simuladoRun(key) {
    const cfg = SIM_CONFIG().find(s => s.key === key);
    if (!cfg) return notFound();
    const ch = chapterById(key);
    const pool = ch ? ch.questions : [...ALL_CHAPTER_QS, ...FINAL];
    const items = shuffle(pool).slice(0, cfg.n).map(q => ({ q, opts: shuffle([q.c, ...q.w]), ans: null }));
    let secs = 0;

    app.innerHTML = `
      <section class="page sim" style="--c:${cfg.color}">
        <a class="back" href="#/simulados">← Sair do simulado</a>
        <header class="page-head"><span class="eyebrow">Simulado</span><h1>${cfg.icon} ${cfg.title}</h1>
          <p>Responda com calma. A correção aparece no final.</p></header>
        <div class="sim-bar">
          <span>⏱️ <b id="timer">00:00</b></span>
          <span><b id="answered">0</b>/${items.length} respondidas</span>
          <button type="button" class="btn btn-primary" id="finish">Finalizar</button>
        </div>
        <div id="simList"></div>
        <div class="center"><button type="button" class="btn btn-primary btn-lg" id="finish2">Finalizar simulado ✓</button></div>
      </section>`;

    const list = $('#simList');
    items.forEach((it, i) => {
      const card = document.createElement('article');
      card.className = 'qcard sim-q';
      card.innerHTML = `
        <div class="qhead"><span class="qnum">Questão ${i + 1}</span>${it.q.t ? `<span class="tag">${it.q.t}</span>` : ''}<span class="lvl lvl-${slug(it.q.n)}">${it.q.n}</span></div>
        <div class="qtext">${it.q.q}</div>
        <div class="options" role="group" aria-label="Alternativas da questão ${i + 1}">
          ${it.opts.map((o, j) => `<button type="button" class="opt" aria-pressed="false" data-j="${j}"><span class="letter">${LETTERS[j]}</span><span class="otext">${o}</span></button>`).join('')}
        </div>`;
      card.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
        it.ans = it.opts[+b.dataset.j];
        card.querySelectorAll('.opt').forEach(x => { x.classList.remove('selected'); x.setAttribute('aria-pressed', 'false'); });
        b.classList.add('selected');
        b.setAttribute('aria-pressed', 'true');
        card.classList.add('answered');
        $('#answered').textContent = items.filter(x => x.ans !== null).length;
      }));
      list.appendChild(card);
    });

    const timer = setInterval(() => { secs++; const t = $('#timer'); if (t) t.textContent = fmtTime(secs); }, 1000);
    cleanup = () => clearInterval(timer);

    function finish() {
      const missing = items.filter(x => x.ans === null).length;
      if (missing && !window.confirm(`Ainda faltam ${missing} questão(ões) sem resposta. Quer finalizar mesmo assim?`)) return;
      clearInterval(timer);
      cleanup = null;
      simResults(items, secs, cfg);
    }
    $('#finish').addEventListener('click', finish);
    $('#finish2').addEventListener('click', finish);
  }

  function simResults(items, secs, cfg) {
    const score = items.filter(x => x.ans === x.q.c).length;
    const total = items.length;
    const pct = Math.round((score / total) * 100);
    const pass = pct >= 70;
    const wrong = items.filter(x => x.ans !== x.q.c).map(x => x.q);
    state.sims.unshift({ key: cfg.key, title: cfg.title, score, total, pct, secs, date: Date.now() });
    state.sims = state.sims.slice(0, 30);
    save();
    if (score) addXP(score * 3);

    let headline, text, emoji;
    if (pct === 100) { emoji = '🏆'; headline = withName('Gabaritou! Nota máxima!'); text = 'Incrível! Você dominou esse conteúdo. Que tal o Desafio Final?'; }
    else if (pass) { emoji = '🎉'; headline = withName('Aprovado! Mandou bem!'); text = 'Ótimo resultado! Revise as questões que errou para chegar nos 100%.'; }
    else if (pct >= 40) { emoji = '💪'; headline = withName('Você está no caminho!'); text = 'Falta pouco! Refaça as questões erradas com as explicações e depois tente outro simulado.'; }
    else { emoji = '🌱'; headline = withName('Todo começo é assim!'); text = 'Não desanime! Volte nas aulas, leia as explicações com calma e refaça as questões. Você vai evoluir muito!'; }

    app.innerHTML = `
      <section class="page" style="--c:${cfg.color}">
        <a class="back" href="#/simulados">← Simulados</a>
        <div class="result-card big">
          <div class="trophy" aria-hidden="true">${emoji}</div>
          <div class="score-ring ${pass ? 'ok' : 'bad'}" style="--p:${pct}"><span>${pct}%</span></div>
          <h1>${headline}</h1>
          <p class="result-line">Você acertou <b>${score} de ${total}</b> em <b>${fmtTime(secs)}</b>${score ? ` · +${score * 3} XP` : ''}</p>
          <p>${text}</p>
          <div class="actions">
            ${wrong.length ? '<button type="button" class="btn btn-primary" id="redo">🔁 Refazer as que errei (com explicação)</button>' : ''}
            <a class="btn btn-ghost" href="#/simulado/${cfg.key}">Novo simulado</a>
          </div>
        </div>
        <h2 class="section-title">Correção</h2>
        <div class="review">
          ${items.map((x, i) => {
            const ok = x.ans === x.q.c;
            return `<details class="rev ${ok ? 'ok' : 'bad'}" ${ok ? '' : 'open'}>
              <summary><span class="rev-icon" aria-hidden="true">${ok ? '✔' : '✘'}</span> Questão ${i + 1} <span class="sr-only">${ok ? 'certa' : 'errada'}</span></summary>
              <div class="qtext">${x.q.q}</div>
              <p><b>Sua resposta:</b> ${x.ans === null ? '<i>em branco</i>' : x.ans}</p>
              ${ok ? '' : `<p><b>Resposta certa:</b> ${x.q.c}</p>`}
              <div class="exp">${x.q.e}</div>
            </details>`;
          }).join('')}
        </div>
      </section>`;
    window.scrollTo(0, 0);
    if (pass) setTimeout(bigCelebrate, 250);
    const redo = $('#redo');
    if (redo) redo.addEventListener('click', () => {
      practiceView({
        title: '🔁 Refazendo as questões do simulado',
        subtitle: 'Agora com explicação! Se errar de novo, leia com calma e tente outra vez.',
        questions: wrong,
        color: cfg.color,
        back: '#/simulados',
        backLabel: '← Simulados'
      });
      window.scrollTo(0, 0);
    });
  }

  function notFound() {
    app.innerHTML = `<section class="page center"><div class="result-card"><div class="trophy" aria-hidden="true">🧭</div>
      <h1>Página não encontrada</h1><p>Parece que esse caminho não existe.</p>
      <div class="actions"><a class="btn btn-primary" href="#/">Voltar para a apostila</a></div></div></section>`;
  }

  /* ================= Rotas ================= */
  let cleanup = null;
  function route() {
    if (cleanup) { cleanup(); cleanup = null; }
    const [a, b, c] = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    switch (a) {
      case undefined: home(); break;
      case 'cap': chapterView(b); break;
      case 'aula': lessonView(b, Number(c) || 0); break;
      case 'exercicios': b ? exercisesChapter(b) : exercisesHub(); break;
      case 'simulados': simuladosMenu(); break;
      case 'simulado': simuladoRun(b); break;
      case 'desafio': desafio(); break;
      default: notFound();
    }
    const current = a === 'simulado' ? 'simulados' : (a === 'cap' || a === 'aula' ? '' : a || '');
    document.querySelectorAll('.nav a').forEach(l => {
      if (l.dataset.route === current) l.setAttribute('aria-current', 'page');
      else l.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
    updateXP();
  }

  window.addEventListener('hashchange', route);
  route();
})();
