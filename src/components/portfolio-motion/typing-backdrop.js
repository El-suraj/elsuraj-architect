  const samples = [
    ['import', ' { createWorkspace } ', 'from', ' "./workspace";'],
    ['type', ' Project = { id: string; name: string; active: boolean };'],
    ['const', ' workspace = createWorkspace({ mode: "production" });'],
    ['const', ' projects = await workspace.projects.list();'],
    ['function', ' isShipped(project: Project) { return project.active; }'],
    ['const', ' shipped = projects.filter(isShipped);'],
    ['export', ' async function buildIndex(items: Project[]) {'],
    ['  const', ' index = new Map<string, Project>();'],
    ['  for', ' (const item of items) index.set(item.id, item);'],
    ['  return', ' index;'],
    ['}', ' // ready for query'],
    ['const', ' byId = await buildIndex(shipped);'],
    ['const', ' summary = { total: projects.length, shipped: byId.size };'],
    ['await', ' workspace.publish("portfolio", summary);'],
    ['const', ' response = { ok: true, status: 200 };'],
    ['console.info', '("Build complete", response.status);'],
    ['//', ' Design the workflow. Build the system. Ship the solution.'],
  ];

export function mountTypingBackdrop(host, home, viewport, canvas) {
    const ctx = canvas.getContext('2d');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let active = false, timer = 0, began, elapsed = 0;
    let width = 0, height = 0, rows = 0;
    const lineHeight = 25, step = 490, colors = ['#c4a5ff', '#74dfff', '#75f1b6', '#ff98d2'];
    const draw = (time, all = false) => {
      if (!ctx || !rows) return;
      ctx.clearRect(0, 0, width, height);
      const duration = rows * step;
      const phase = all ? duration : time % (duration + 1600);
      const line = Math.floor(phase / step);
      if (!all && phase >= duration + 950) ctx.globalAlpha = Math.max(0, (duration + 1500 - phase) / 550);
      const col = width >= 1050 ? 3 : width >= 680 ? 2 : 1;
      const colWidth = width / col;
      ctx.font = '14px ui-monospace, Menlo, Consolas, monospace';
      ctx.textBaseline = 'middle';
      for (let row = 0; row < Math.min(rows, line + 1); row++) {
        const fraction = row < line ? 1 : (phase % step) / (step * .9);
        for (let c = 0; c < col; c++) {
          const left = colWidth * c + 19;
          const y = row * lineHeight + 14;
          const tokens = samples[(row + c * 7) % samples.length];
          const maxChars = Math.floor((colWidth - 56) / ctx.measureText('M').width);
          const count = Math.floor(Math.min(maxChars, tokens.join('').length) * Math.min(1, fraction));
          ctx.save();
          ctx.beginPath(); ctx.rect(left, y - 11, colWidth - 28, 22); ctx.clip();
          ctx.fillStyle = '#8b80aa';
          ctx.fillText(String(row + 1).padStart(2, '0'), left, y);
          let written = 0, x = left + 31;
          for (let i = 0; i < tokens.length && written < count; i++) {
            const chunk = tokens[i].slice(0, count - written);
            ctx.fillStyle = colors[(i + (i ? c : 0)) % colors.length];
            ctx.fillText(chunk, x, y);
            x += ctx.measureText(chunk).width;
            written += chunk.length;
          }
          if (!all && row === line) {ctx.fillStyle = '#adf0c6'; ctx.fillRect(x + 2, y - 7, 2, 14);}
          ctx.restore();
        }
      }
      ctx.globalAlpha = 1;
    };
    const updateSize = () => {
      host.style.setProperty('--motion-start', (home.getBoundingClientRect().bottom - host.getBoundingClientRect().top) + 'px');
      width = viewport.clientWidth; height = viewport.clientHeight;
      rows = Math.floor(height / lineHeight);
      const density = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * density); canvas.height = Math.round(height * density);
      ctx?.setTransform(density, 0, 0, density, 0, 0);
      draw(elapsed, reduced.matches);
    };
    const halt = () => {
      if (timer) clearTimeout(timer);
      timer = 0; began = undefined;
    };
    const play = () => {
      halt();
      if (reduced.matches) {draw(elapsed, true); return;}
      if (!active || host.classList.contains("motion-paused") || document.hidden || !ctx) return;
      const tick = () => {
        const now = performance.now();
        if (began !== undefined) elapsed += now - began;
        began = now;
        draw(elapsed);
        timer = setTimeout(tick, 65);
      };
      tick();
    };
    const resize = new ResizeObserver(updateSize);
    resize.observe(home);
    resize.observe(viewport);
    const exposure = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      play();
    }, {threshold: .12});
    exposure.observe(viewport);
    const motion = new MutationObserver(play);
    motion.observe(host, {attributes: true, attributeFilter: ['class']});
    reduced.addEventListener('change', play);
    document.addEventListener('visibilitychange', play);
    updateSize();

    return () => {
      halt();
      resize.disconnect();
      exposure.disconnect();
      motion.disconnect();
      reduced.removeEventListener('change', play);
      document.removeEventListener('visibilitychange', play);
    };
}
