(() => {
  const body = document.body;
  const menuButton = document.querySelector('[data-menu-button]');
  const menu = document.querySelector('[data-menu]');

  const setMenuState = (open) => {
    if (!menuButton || !menu) return;
    menuButton.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    body.classList.toggle('menu-open', open);
  };

  menuButton?.addEventListener('click', () => {
    setMenuState(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  menu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuState(false);
  });

  const lightbox = document.querySelector('[data-lightbox]');
  const lightboxImage = document.querySelector('[data-lightbox-image]');
  const lightboxCaption = document.querySelector('[data-lightbox-caption]');
  const closeLightbox = document.querySelector('[data-lightbox-close]');

  document.querySelectorAll('[data-image]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!lightbox || !lightboxImage || !lightboxCaption) return;
      lightboxImage.src = button.dataset.image || '';
      lightboxImage.alt = button.dataset.alt || '';
      lightboxCaption.textContent = button.dataset.alt || '';
      lightbox.showModal();
    });
  });

  closeLightbox?.addEventListener('click', () => lightbox?.close());
  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  const pushEvent = (eventName, details = {}) => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...details });
  };

  document.querySelectorAll('[data-track]').forEach((link) => {
    link.addEventListener('click', () => {
      pushEvent('contato_clique', { canal: link.dataset.track });
    });
  });

  const form = document.querySelector('#quote-form');
  const formStatus = document.querySelector('[data-form-status]');

  form?.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      if (formStatus) formStatus.textContent = 'Revise os campos obrigatórios para continuar.';
      return;
    }

    const data = new FormData(form);
    const email = String(data.get('email') || '').trim();
    const lines = [
      'Olá! Gostaria de solicitar um orçamento.',
      '',
      `Nome: ${String(data.get('nome') || '').trim()}`,
      `Telefone: ${String(data.get('telefone') || '').trim()}`,
      `Solução: ${String(data.get('solucao') || '').trim()}`,
      `Cidade/local: ${String(data.get('cidade') || '').trim()}`,
      email ? `E-mail: ${email}` : '',
      '',
      'Detalhes:',
      String(data.get('mensagem') || '').trim(),
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/5534999070172?text=${encodeURIComponent(lines.join('\n'))}`;
    pushEvent('formulario_orcamento', { solucao: data.get('solucao') });

    if (formStatus) formStatus.textContent = 'Solicitação preparada. Abrindo o WhatsApp para sua confirmação...';
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });

  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
})();

