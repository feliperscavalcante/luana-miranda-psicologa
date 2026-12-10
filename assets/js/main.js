{
  // Link do WhatsApp com mensagem pronta (alterar aqui se o número mudar)
  const numero = '5586994085225';
  const mensagem = 'Olá, Luana! Vim pelo site e gostaria de agendar uma primeira conversa sobre meu filho(a).';
  const link = 'https://wa.me/' + numero + '?text=' + encodeURIComponent(mensagem);
  document.querySelectorAll('.js-whats').forEach(a => {
    a.href = link;
    // Registra no Google Analytics qual botão de WhatsApp foi usado
    a.addEventListener('click', () => {
      if (typeof gtag === 'function') {
        gtag('event', 'clique_whatsapp', { local: a.dataset.local || 'outro' });
      }
    });
  });

  // Ano atual no rodapé
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  // Fio rosé que liga as etapas do acompanhamento
  const linha = document.querySelector('.linha');
  const fio = linha && linha.querySelector('.fio');
  const desenharFio = () => {
    if (!fio) return;
    const etapas = [...linha.querySelectorAll('.etapa')];
    const topo = linha.getBoundingClientRect().top;
    const pontos = etapas.map(li => li.getBoundingClientRect().top - topo + 21);
    const x = 23;
    let d = 'M' + x + ' ' + pontos[0];
    for (let i = 1; i < pontos.length; i++) {
      const y0 = pontos[i - 1], y1 = pontos[i], meio = (y1 - y0) / 2;
      const lado = i % 2 ? 18 : -18;
      d += ' C' + (x + lado) + ' ' + (y0 + meio * 0.6) + ', ' + (x + lado) + ' ' + (y1 - meio * 0.6) + ', ' + x + ' ' + y1;
    }
    const path = fio.querySelector('path');
    path.setAttribute('d', d);
    fio.style.setProperty('--len', Math.ceil(path.getTotalLength()) + 1);
  };
  desenharFio();
  const roFio = new ResizeObserver(desenharFio);
  if (linha) roFio.observe(linha);

  if (fio && 'IntersectionObserver' in window) {
    const ioFio = new IntersectionObserver(entradas => {
      if (entradas.some(e => e.isIntersecting)) { fio.classList.add('ativo'); ioFio.disconnect(); }
    }, { threshold: 0.25 });
    ioFio.observe(linha);
  } else if (fio) {
    fio.classList.add('ativo');
  }

  // Barra fixa do WhatsApp no celular: aparece depois que o botão do topo sai da tela
  const barra = document.getElementById('barra');
  const ctaHero = document.getElementById('cta-hero');
  if (barra && ctaHero && 'IntersectionObserver' in window) {
    const ioBarra = new IntersectionObserver(([e]) => {
      barra.classList.toggle('visivel', !e.isIntersecting && e.boundingClientRect.top < 0);
    });
    ioBarra.observe(ctaHero);
  }
}

{
  // Abas das demandas (Autismo, TDAH, Ansiedade, Depressão)
  const abas = [...document.querySelectorAll('.abas [role="tab"]')];
  const ativar = (aba, foco) => {
    abas.forEach(a => {
      const sel = a === aba;
      a.setAttribute('aria-selected', sel);
      a.tabIndex = sel ? 0 : -1;
      document.getElementById(a.getAttribute('aria-controls')).hidden = !sel;
    });
    if (foco) aba.focus();
  };
  abas.forEach((aba, i) => {
    aba.addEventListener('click', () => ativar(aba));
    aba.addEventListener('keydown', e => {
      const passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!passo) return;
      e.preventDefault();
      ativar(abas[(i + passo + abas.length) % abas.length], true);
    });
  });
}
