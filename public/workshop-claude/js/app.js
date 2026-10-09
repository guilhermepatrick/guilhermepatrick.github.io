/* =========================================================
   Deck — WorkShop Bamaq "Claudão mode"
   Navegação simples: setas, clique, espaço, swipe.
   Para adicionar um slide, basta criar outra <section class="slide">.
   ========================================================= */
(function () {
  'use strict';

  const slides  = Array.from(document.querySelectorAll('.slide'));
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  const current = document.getElementById('current');
  const total   = document.getElementById('total');
  const bar     = document.getElementById('progressBar');

  let index = 0;

  function render() {
    slides.forEach((s, i) => s.classList.toggle('is-active', i === index));
    current.textContent  = index + 1;
    total.textContent    = slides.length;
    prevBtn.disabled     = index === 0;
    nextBtn.disabled     = index === slides.length - 1;
    bar.style.width      = ((index + 1) / slides.length * 100) + '%';
    location.hash        = 'slide-' + (index + 1);
  }

  function go(n) {
    index = Math.max(0, Math.min(slides.length - 1, n));
    render();
  }

  prevBtn.addEventListener('click', () => go(index - 1));
  nextBtn.addEventListener('click', () => go(index + 1));

  document.addEventListener('keydown', (e) => {
    if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); go(index + 1); }
    if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key))     { e.preventDefault(); go(index - 1); }
    if (e.key === 'Home') go(0);
    if (e.key === 'End')  go(slides.length - 1);
  });

  // swipe (mobile / trackpad touch)
  let touchX = null;
  document.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const delta = e.changedTouches[0].clientX - touchX;
    if (Math.abs(delta) > 60) go(delta < 0 ? index + 1 : index - 1);
    touchX = null;
  }, { passive: true });

  // abre direto num slide via #slide-N (e responde a troca de hash na barra)
  function readHash() {
    const n = parseInt((location.hash.match(/slide-(\d+)/) || [])[1], 10);
    return isNaN(n) ? null : n - 1;
  }
  window.addEventListener('hashchange', () => {
    const n = readHash();
    if (n !== null && n !== index) go(n);
  });

  const fromHash = readHash();
  if (fromHash !== null) index = fromHash;

  render();
})();

/* =========================================================
   Modal de detalhe do agente (slide "Quem é quem na esteira")
   Conteúdo vem do .agent__detail dentro de cada card.
   ========================================================= */
(function () {
  'use strict';

  const modal = document.getElementById('modal');
  if (!modal) return;

  const elNum   = document.getElementById('modalNum');
  const elName  = document.getElementById('modalName');
  const elRole  = document.getElementById('modalRole');
  const elBody  = document.getElementById('modalBody');
  const btnClose = document.getElementById('modalClose');

  let lastFocus = null;

  function open(card) {
    const detail = card.querySelector('.agent__detail');
    if (!detail) return;

    lastFocus = card;
    elNum.textContent  = card.querySelector('.agent__num').textContent;
    elName.textContent = card.querySelector('.agent__name').textContent;
    elRole.textContent = card.querySelector('.agent__role').textContent;

    elBody.innerHTML = '';
    elBody.appendChild(detail.cloneNode(true).firstElementChild ? detail.cloneNode(true) : detail.cloneNode(true));
    const clone = elBody.firstElementChild;
    clone.removeAttribute('hidden');
    clone.className = 'detail';

    // iframes só carregam quando o modal abre (evita 500 KB no load do deck)
    clone.querySelectorAll('iframe[data-src]').forEach(f => {
      f.src = f.getAttribute('data-src');
    });

    modal.hidden = false;
    document.body.classList.add('is-locked');
    btnClose.focus();
  }

  function close() {
    modal.hidden = true;
    elBody.innerHTML = '';          // descarrega os iframes
    document.body.classList.remove('is-locked');
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll('.agent').forEach(card => {
    card.addEventListener('click', () => open(card));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(card); }
    });
  });

  modal.addEventListener('click', e => {
    if (e.target.hasAttribute('data-close')) close();
  });

  document.addEventListener('keydown', e => {
    if (!modal.hidden && e.key === 'Escape') { e.preventDefault(); close(); }
  }, true);

  // enquanto o modal está aberto, as setas não trocam de slide
  document.addEventListener('keydown', e => {
    if (!modal.hidden && e.key !== 'Escape' && e.key !== 'Tab') e.stopPropagation();
  }, true);
})();

/* =========================================================
   Abas do print do painel (slide "Clicou no robô, viu a máquina")
   ========================================================= */
(function () {
  'use strict';

  document.querySelectorAll('[data-pd]').forEach(box => {
    const tabs = box.querySelectorAll('[data-pd-tab]');
    const imgs = box.querySelectorAll('[data-pd-img]');
    tabs.forEach(tab => tab.addEventListener('click', () => {
      const k = tab.dataset.pdTab;
      tabs.forEach(t => t.classList.toggle('is-on', t === tab));
      imgs.forEach(i => { i.hidden = i.dataset.pdImg !== k; });
      tab.blur();                    // Enter/Espaço voltam a trocar de slide
    }));
  });
})();
