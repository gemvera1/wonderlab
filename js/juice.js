/* Juice: confetti + Sparky the lab buddy. Everything here is "feedback that feels good". */
const Juice = (() => {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MOUTH = {
    happy: 'M22 42 Q32 52 42 42', sad: 'M23 48 Q32 40 41 48',
    wow: 'M28 43 a4 5 0 1 0 8 0 a4 5 0 1 0 -8 0', think: 'M25 46 L39 44'
  };
  const PRAISE = ['Brilliant!', 'You got it!', 'Super scientist!', 'Nailed it!', 'Wonderful!', 'Yes! Keep going!'];
  const OOPS = ['Not quite. Try again!', 'Almost! Think about it.', 'Hmm, have another go!'];
  let hideTimer, canvas, ctx, parts = [], raf = 0;

  function mountSparky() {
    if (document.getElementById('sparky')) return;
    const el = document.createElement('div');
    el.id = 'sparky';
    el.setAttribute('aria-live', 'polite');
    el.innerHTML = `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <line x1="32" y1="6" x2="32" y2="14" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/>
        <circle cx="32" cy="6" r="4" fill="#f59e0b"/>
        <circle cx="32" cy="36" r="22" fill="#5b4cf2"/>
        <circle cx="32" cy="36" r="22" fill="none" stroke="#c7d2fe" stroke-width="2"/>
        <circle id="spkEyeL" cx="24" cy="32" r="4.5" fill="#fff"/><circle id="spkEyeR" cx="40" cy="32" r="4.5" fill="#fff"/>
        <circle cx="24" cy="33" r="2" fill="#1e1b4b"/><circle cx="40" cy="33" r="2" fill="#1e1b4b"/>
        <path id="spkMouth" d="${MOUTH.happy}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
      </svg>
      <div id="sparkyBubble" class="hide"></div>`;
    document.body.appendChild(el);
  }
  function setMood(m) {
    const mouth = document.getElementById('spkMouth');
    if (mouth) { mouth.setAttribute('d', MOUTH[m] || MOUTH.happy); mouth.setAttribute('fill', m === 'wow' ? '#fff' : 'none'); }
  }
  function say(msg, mood = 'happy', ms = 3500) {
    mountSparky(); setMood(mood);
    const b = document.getElementById('sparkyBubble');
    b.textContent = msg; b.classList.remove('hide');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => { b.classList.add('hide'); setMood('happy'); }, ms);
  }

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    parts.forEach(p => {
      p.vy += 0.18; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6); ctx.restore();
    });
    parts = parts.filter(p => p.y < canvas.height + 20);
    if (parts.length) raf = requestAnimationFrame(frame);
    else { ctx.clearRect(0, 0, canvas.width, canvas.height); raf = 0; }
  }
  function confetti(n = 90) {
    if (reduce) return;
    if (!canvas) {
      canvas = document.createElement('canvas'); canvas.id = 'confettiCanvas';
      document.body.appendChild(canvas); ctx = canvas.getContext('2d');
    }
    canvas.width = innerWidth; canvas.height = innerHeight;
    const colors = ['#4361ee', '#f59e0b', '#10b981', '#ec4899', '#7c3aed', '#06b6d4'];
    for (let i = 0; i < n; i++) {
      parts.push({
        x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .6,
        vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4,
        s: 6 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - .5) * .4,
        c: colors[i % colors.length]
      });
    }
    if (!raf) raf = requestAnimationFrame(frame);
  }
  const pick = a => a[Math.floor(Math.random() * a.length)];
  return {
    say, confetti, mountSparky,
    cheer(msg) { playTone(740, 90); say(msg || pick(PRAISE), 'happy', 2200); },
    oops(msg) { playTone(220, 180); say(msg || pick(OOPS), 'sad', 2800); },
    win(msg) { Juice.confetti(140); playWin(); say(msg, 'wow', 4500); }
  };
})();
