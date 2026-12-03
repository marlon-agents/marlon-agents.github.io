/**
 * Portfólio — Marlon Ferreira (v2)
 * Movimento leve: palavra rotativa, reveal on scroll, barra de
 * progresso, voltar ao topo, copiar e-mail e ano corrente.
 * Respeita prefers-reduced-motion.
 */

document.addEventListener('DOMContentLoaded', () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Ano corrente
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Palavra rotativa no hero
  const typedEl = document.getElementById('typed');
  if (typedEl && !reduced) {
    const words = (typedEl.dataset.words || 'agentes de IA|sistemas multi-agentes|ferramentas open source|HealthTech|3D na web').split('|');
    let wi = 0, ci = words[0].length, deleting = true;

    function tick() {
      const word = words[wi];
      if (deleting) {
        ci--;
        if (ci <= 0) {
          deleting = false;
          wi = (wi + 1) % words.length;
          setTimeout(tick, 350);
          return;
        }
        typedEl.textContent = word.slice(0, ci);
        setTimeout(tick, 32);
      } else {
        const next = words[wi];
        ci++;
        typedEl.textContent = next.slice(0, ci);
        if (ci >= next.length) {
          deleting = true;
          setTimeout(tick, 2100);
          return;
        }
        setTimeout(tick, 62);
      }
    }
    setTimeout(tick, 2200);
  }

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  if (!reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  // Barra de progresso + botão voltar ao topo
  const progress = document.getElementById('progress');
  const toTop = document.getElementById('to-top');
  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    if (progress) progress.style.transform = 'scaleX(' + ratio + ')';
    if (toTop) toTop.classList.toggle('show', window.scrollY > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
  }

  // Copiar e-mail
  const copyBtn = document.getElementById('copy-email');
  const emailEl = document.getElementById('email-addr');
  if (copyBtn && emailEl) {
    copyBtn.addEventListener('click', async () => {
      const email = emailEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
      } catch (_) {
        const range = document.createRange();
        range.selectNodeContents(emailEl);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        document.execCommand('copy');
        sel.removeAllRanges();
      }
      const original = copyBtn.textContent;
      copyBtn.textContent = copyBtn.dataset.done || 'Copiado ✓';
      setTimeout(() => { copyBtn.textContent = original; }, 1800);
    });
  }
});
