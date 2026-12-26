(() => {
  const dialog = document.querySelector('#case-dialog');
  const detail = document.querySelector('#case-details');
  let trigger;
  document.querySelectorAll('[data-case]').forEach(link => {
    link.addEventListener('click', event => {
      if (!dialog?.showModal || event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
      const tpl = document.getElementById('tpl-' + link.dataset.case);
      if (!tpl || dialog.open) return;
      event.preventDefault();
      trigger = link;
      detail.replaceChildren(tpl.content.cloneNode(true));
      dialog.showModal();
      detail.scrollTop = 0;
    });
  });
  dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog?.addEventListener('close', () => { trigger?.focus(); });
  const rail = document.querySelector('#header-rail');
  if (rail) {
    let scheduled = false;
    function syncHeader() {
      rail.classList.toggle('is-compact', window.scrollY > 48);
      scheduled = false;
    }
    window.addEventListener('scroll', () => {
      if (!scheduled) {
        scheduled = true;
        window.requestAnimationFrame(syncHeader);
      }
    }, { passive: true });
    window.addEventListener('pageshow', syncHeader);
    syncHeader();
  }

  const menu = document.querySelector('.mobile-menu');
  const menuButton = menu?.querySelector('summary');
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.open = false;
    const section = document.querySelector(link.getAttribute('href'));
    if (section) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
  }));
  document.addEventListener('click', event => {
    if (menu?.open && !menu.contains(event.target)) menu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu?.open && !dialog?.open) {
      menu.open = false;
      menuButton?.focus();
    }
  });

  const nav = [...document.querySelectorAll('nav a')];
  function setActive(id) {
    nav.forEach(a => {
      if (a.getAttribute('href') === id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('hashchange', () => setActive(location.hash || '#home'));
  setActive(location.hash || '#home');
})();