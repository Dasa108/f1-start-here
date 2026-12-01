(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const bar = document.querySelector('.progress');
  const dots = document.querySelector('.dots');
  const prevBtn = document.querySelector('#prev'), nextBtn = document.querySelector('#next');
  let i = 0;

  slides.forEach((_, k) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `Go to slide ${k + 1}`);
    b.onclick = () => go(k);
    dots.append(b);
  });

  function go(n) {
    i = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach((s, k) => {
      s.classList.toggle('active', k === i);
      s.classList.toggle('prev', k < i);
      s.setAttribute('aria-hidden', k !== i);
    });
    bar.style.width = ((i + 1) / slides.length * 100) + '%';
    [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
    prevBtn.disabled = i === 0;
    nextBtn.textContent = i === slides.length - 1 ? 'Finish ✓' : 'Next →';
    history.replaceState(null, '', '#' + (i + 1));
  }
  const next = () => i === slides.length - 1 ? (location.href = nextBtn.dataset.finish) : go(i + 1);

  prevBtn.onclick = () => go(i - 1);
  nextBtn.onclick = next;
  document.querySelectorAll('[data-next]').forEach(b => b.onclick = next);

  addEventListener('keydown', e => {
    if (['ArrowRight', 'PageDown'].includes(e.key)) next();
    if (['ArrowLeft', 'PageUp'].includes(e.key)) go(i - 1);
  });
  let x0 = null;
  addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 60) dx < 0 ? next() : go(i - 1);
  });

  // Mini quizzes: <div class="quiz" data-answer="b"> with <button data-v="…">
  document.querySelectorAll('.quiz').forEach(q => {
    const fb = q.querySelector('.fb');
    q.querySelectorAll('.opts button').forEach(b => b.onclick = () => {
      const ok = b.dataset.v === q.dataset.answer;
      b.classList.add(ok ? 'right' : 'wrong');
      if (ok) q.querySelectorAll('.opts button').forEach(x => x.disabled = true);
      fb.textContent = ok ? q.dataset.yes : 'Not quite. Try again!';
    });
  });

  const h = parseInt(location.hash.slice(1), 10);
  go(Number.isFinite(h) ? h - 1 : 0);
})();
