// TechCatalog - Lógica da aplicação (sem quiz)
// Funciona com dados locais. Sem banco de dados, sem APIs externas obrigatórias.

(function () {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  // Ícones inline SVG (consistentes, sem dependência externa)
  const ICONS = {
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    layout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
    terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="15" x2="4" y2="15"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="15" x2="23" y2="15"/></svg>`,
    brain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 18c-3.53-5-10-7-10-7a24.7 24.7 0 0 1 4.65-5.75c1.44-2.36 3.6-4.17 6.35-4.17s4.91 1.81 6.35 4.17c2.61 4.28 4.65 5.75 4.65 5.75S19.48 17 16 17c-1.13 0-2-2-2-2s-.87-2-2-2-2 2-2 2c-3.48 0-5 2-5 2z"/></svg>`,
  };

  function icon(key) {
    return ICONS[key] || ICONS.code;
  }

  // WhatsApp configurável no config.js
  function whatsappMessage(texto) {
    const cfg = window.TC_CONFIG && window.TC_CONFIG.whatsapp;
    const number = (cfg && cfg.number) || '5586995854963';
    const msg = texto || (cfg && cfg.msgPadrao) || 'Olá! Gostaria de mais informações.';
    return `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
  }

  function whatsappLink(texto) {
    const url = whatsappMessage(texto);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  // Busca funcional: nomes, descrições e palavras-chave
  function buscar(termo, tipo) {
    const t = (termo || '').toLowerCase().trim();
    const resultados = [];

    if (tipo === 'tecnologia' || tipo === null || tipo === undefined) {
      (window.TC_DATA.tecnologias || []).forEach((tech) => {
        const texto = [
          tech.nome,
          tech.resumo,
          tech.oque,
          (tech.relacionados || []).join(' '),
          (tech.complementam || []).join(' '),
          tech.curso,
        ].join(' ').toLowerCase();
        if (!t || texto.includes(t)) resultados.push({ ...tech, tipo: 'tecnologia' });
      });
    }

    if (tipo === 'curso' || tipo === null || tipo === undefined) {
      (window.TC_DATA.cursos || []).forEach((curso) => {
        const texto = [
          curso.nome,
          curso.descricao,
          (curso.conteudo || []).join(' '),
          (curso.tecnologias || []).join(' '),
          curso.projeto,
          (curso.prerequisitos || ''),
        ].join(' ').toLowerCase();
        if (!t || texto.includes(t)) resultados.push({ ...curso, tipo: 'curso' });
      });
    }

    return resultados;
  }

  function filtrar(resultados, filtros) {
    return resultados.filter((item) => {
      if (filtros.categoria && item.categoria !== filtros.categoria) return false;
      if (filtros.nivel && item.nivel !== filtros.nivel) return false;
      if (filtros.tipo && item.tipo !== filtros.tipo) return false;
      return true;
    });
  }

  function ordenar(lista, ordem) {
    const arr = [...lista];
    if (ordem === 'alfabetica') {
      arr.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    }
    return arr;
  }

  window.TC_APP = {
    $, $$, icon, whatsappMessage, whatsappLink, buscar, filtrar, ordenar,
  };
})();
