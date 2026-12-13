(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('yr').textContent = new Date().getFullYear();

  // sticky nav
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('stuck', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // typed headline
  const words = ['agentic AI systems.', 'RAG pipelines.', 'multi-agent workflows.', 'production ML APIs.'];
  const el = document.getElementById('type');
  if (reduce) { el.textContent = words[0]; }
  else {
    let w = 0, i = 0, del = false;
    (function tick() {
      const word = words[w];
      el.textContent = word.slice(0, i);
      if (!del && i === word.length) { del = true; return setTimeout(tick, 1600); }
      if (del && i === 0) { del = false; w = (w + 1) % words.length; }
      i += del ? -1 : 1;
      setTimeout(tick, del ? 35 : 70);
    })();
  }

  // scroll reveal
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(n => io.observe(n));

  // count-up stats
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    cio.unobserve(e.target);
    const n = e.target, to = parseFloat(n.dataset.count), dec = +(n.dataset.dec || 0), suf = n.dataset.suffix || '';
    if (reduce) { n.textContent = to.toFixed(dec) + suf; return; }
    const t0 = performance.now(), dur = 1400;
    (function step(t) {
      const p = Math.min((t - t0) / dur, 1), v = to * (1 - Math.pow(1 - p, 3));
      n.textContent = v.toFixed(dec) + suf;
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }), { threshold: .6 });
  document.querySelectorAll('[data-count]').forEach(n => cio.observe(n));

  // agent-trace terminal
  const lines = [
    '<span class="t-c"># orchestrator → specialist agents</span>',
    '<span class="t-k">from</span> langgraph.graph <span class="t-k">import</span> StateGraph',
    '',
    'graph = StateGraph(AgentState)',
    'graph.add_node(<span class="t-s">"retrieve"</span>, rag_search)',
    'graph.add_node(<span class="t-s">"reason"</span>,   llm_agent)',
    'graph.add_node(<span class="t-s">"verify"</span>,   guardrails)',
    '',
    '<span class="t-a">▶ run</span> query=<span class="t-s">"leaf spots on tomato"</span>',
    '<span class="t-m">  retrieve</span>  FAISS top-k=4   <span class="t-c">12ms</span>',
    '<span class="t-m">  reason  </span>  remedy drafted  <span class="t-c">cache hit</span>',
    '<span class="t-m">  verify  </span>  ✓ grounded in sources',
    '<span class="t-a">✔ done</span> <span class="t-c">latency −40%</span>'
  ];
  const pre = document.getElementById('term');
  if (reduce) pre.innerHTML = lines.join('\n');
  else {
    let l = 0; pre.innerHTML = '';
    (function next() {
      if (l >= lines.length) return setTimeout(() => { l = 0; pre.innerHTML = ''; next(); }, 4500);
      pre.innerHTML += (l ? '\n' : '') + lines[l++];
      setTimeout(next, l > 8 ? 520 : 260);
    })();
  }

  // neural network background
  const cv = document.getElementById('net'), ctx = cv.getContext('2d');
  let W, H, pts = [], mouse = { x: -999, y: -999 };
  function size() {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.round(Math.min(90, W * H / 16000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
  }
  size(); addEventListener('resize', size);
  addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      if (!reduce) { p.x += p.vx; p.y += p.vy; }
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 150) { ctx.strokeStyle = `rgba(140,160,255,${(1 - d / 150) * .35})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (md < 180) { ctx.strokeStyle = `rgba(110,231,255,${(1 - md / 180) * .6})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      ctx.fillStyle = md < 180 ? '#6ee7ff' : 'rgba(167,139,250,.8)';
      ctx.beginPath(); ctx.arc(a.x, a.y, 1.8, 0, 7); ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  draw();
})();
