/* Début — welcome popup. Edit CONFIG to change the image, text or link. */
(() => {
  const CONFIG = {
    image: 'debut-food-hero.png',
    alt: 'Illustration of a burger, butter chicken and shrimp fettuccine from the Début menu',
    kicker: 'DÉBUT · DOWNTOWN BARRIE',
    title: 'Dinner first.',
    titleEm: 'Stay awhile.',
    note: 'Illustrative image. Actual presentation may vary.',
    primary: { label: 'View the menu', href: 'menu/' },
    secondary: { label: 'Book a table', href: 'book/' },
    delayMs: 700,
    showOncePerSession: true,
  };

  if (typeof HTMLDialogElement !== 'function') return;

  try {
    if (CONFIG.showOncePerSession && sessionStorage.getItem('debutPopupSeen')) return;
  } catch (e) { /* storage unavailable: just show it */ }

  const css = `
    .debut-popup{border:0;padding:0;background:transparent;max-width:min(92vw,860px);width:100%;max-height:92vh;overflow:visible;color:#fff8ef}
    .debut-popup::backdrop{background:rgba(10,14,11,.78)}
    .debut-popup[open]{animation:debutPopIn 260ms cubic-bezier(.2,.65,.3,1)}
    @keyframes debutPopIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
    .debut-popup-card{position:relative;display:grid;grid-template-columns:1.05fr 1fr;background:#151815;border:1px solid #5b4a2c;overflow:hidden;max-height:92vh}
    .debut-popup-art{background:radial-gradient(circle at 50% 45%,#2a2d28,#151815 75%);display:flex;align-items:center;justify-content:center;padding:24px}
    .debut-popup-art img{width:100%;height:auto;max-height:70vh;object-fit:contain;display:block}
    .debut-popup-copy{padding:48px 40px;display:flex;flex-direction:column;justify-content:center;gap:16px}
    .debut-popup-kicker{margin:0;font:600 11px/1.4 'DM Sans',system-ui,sans-serif;letter-spacing:.16em;color:#e4bd7b}
    .debut-popup-title{margin:0;font:400 clamp(36px,5vw,56px)/1.05 'Playfair Display',Georgia,serif;letter-spacing:-.035em;color:#fff8ef}
    .debut-popup-title em{color:#efcf9b}
    .debut-popup-note{margin:0;font:400 12px/1.5 'DM Sans',system-ui,sans-serif;color:#ddd9cf}
    .debut-popup-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:8px}
    .debut-popup-actions a{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 22px;font:600 11px/1 'DM Sans',system-ui,sans-serif;letter-spacing:.09em;text-transform:uppercase;text-decoration:none}
    .debut-popup-actions .primary{background:#e4bd7b;color:#151815}
    .debut-popup-actions .secondary{border:1px solid #fff8ef;color:#fff8ef}
    .debut-popup-close{position:absolute;top:10px;right:10px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(10,14,11,.7);cursor:pointer;z-index:2}
    .debut-popup-close::before,.debut-popup-close::after{content:'';position:absolute;left:13px;right:13px;top:50%;height:2px;background:#fff8ef}
    .debut-popup-close::before{transform:rotate(45deg)}
    .debut-popup-close::after{transform:rotate(-45deg)}
    .debut-popup :focus-visible{outline:3px solid #e4bd7b;outline-offset:3px}
    @media (max-width:700px){
      .debut-popup-card{grid-template-columns:1fr;overflow-y:auto}
      .debut-popup-art{padding:40px 20px 0}
      .debut-popup-art img{max-height:38vh}
      .debut-popup-copy{padding:24px 24px 28px}
      .debut-popup-actions a{flex:1}
    }
    @media (prefers-reduced-motion:reduce){.debut-popup[open]{animation:none}}
  `;

  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);

  const dialog = document.createElement('dialog');
  dialog.className = 'debut-popup';
  dialog.setAttribute('aria-labelledby', 'debut-popup-title');
  dialog.innerHTML = `
    <div class="debut-popup-card">
      <button class="debut-popup-close" type="button" aria-label="Close"></button>
      <div class="debut-popup-art"><img alt=""></div>
      <div class="debut-popup-copy">
        <p class="debut-popup-kicker"></p>
        <h2 class="debut-popup-title" id="debut-popup-title"></h2>
        <p class="debut-popup-note"></p>
        <div class="debut-popup-actions"></div>
      </div>
    </div>`;

  const img = dialog.querySelector('img');
  img.src = CONFIG.image;
  img.alt = CONFIG.alt;
  img.decoding = 'async';
  dialog.querySelector('.debut-popup-kicker').textContent = CONFIG.kicker;
  const title = dialog.querySelector('.debut-popup-title');
  title.append(document.createTextNode(CONFIG.title + ' '));
  const em = document.createElement('em');
  em.textContent = CONFIG.titleEm;
  title.append(em);
  dialog.querySelector('.debut-popup-note').textContent = CONFIG.note;

  const actions = dialog.querySelector('.debut-popup-actions');
  [['primary', CONFIG.primary], ['secondary', CONFIG.secondary]].forEach(([cls, cfg]) => {
    if (!cfg) return;
    const a = document.createElement('a');
    a.className = cls;
    a.href = cfg.href;
    a.textContent = cfg.label;
    actions.append(a);
  });

  const close = () => dialog.close();
  dialog.querySelector('.debut-popup-close').addEventListener('click', close);
  dialog.addEventListener('click', event => { if (event.target === dialog) close(); });
  dialog.addEventListener('close', () => {
    try { sessionStorage.setItem('debutPopupSeen', '1'); } catch (e) {}
    dialog.remove();
  });

  const open = () => {
    document.body.append(dialog);
    dialog.showModal();
  };

  // Show once the image is ready so the popup never opens half-empty.
  const start = () => setTimeout(open, CONFIG.delayMs);
  const preload = new Image();
  preload.onload = start;
  preload.onerror = () => {};
  preload.src = CONFIG.image;
})();
