/* =============================================
   GAROTO STYLE — script.js
   Streetwear Premium | Landing Page
   ============================================= */

/* ===== CONFIGURAÇÕES ===== */
const CONFIG = {
  whatsappNumber: '5583999999999', // Número do WhatsApp (com DDI)
  loaderDuration: 1600,            // Duração do loader em ms
  scrollOffset: 80,                // Offset do scroll suave (altura da navbar)
};

/* =============================================
   LOADER
   ============================================= */
window.addEventListener('load', () => {
  const loader = document.getElementById('page-loader');
  if (!loader) return;

  setTimeout(() => {
    loader.classList.add('hidden');
    // Disparar animações após loader
    document.querySelectorAll('.reveal').forEach((el, i) => {
      if (isInViewport(el)) {
        setTimeout(() => el.classList.add('visible'), i * 80);
      }
    });
  }, CONFIG.loaderDuration);
});

/* =============================================
   NAVBAR — Scroll Effect
   ============================================= */
const mainNav = document.getElementById('mainNav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    mainNav.classList.add('scrolled');
  } else {
    mainNav.classList.remove('scrolled');
  }
});

/* =============================================
   SCROLL SUAVE — Links internos
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    const offset = target.getBoundingClientRect().top + window.scrollY - CONFIG.scrollOffset;
    window.scrollTo({ top: offset, behavior: 'smooth' });

    // Fechar menu mobile se aberto
    const navMenu = document.getElementById('navMenu');
    if (navMenu && navMenu.classList.contains('show')) {
      const toggler = document.querySelector('.navbar-toggler');
      if (toggler) toggler.click();
    }
  });
});

/* =============================================
   REVEAL ANIMATIONS — Scroll
   ============================================= */
function isInViewport(el) {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight * 0.88 && rect.bottom > 0;
}

function handleReveal() {
  document.querySelectorAll('.reveal:not(.visible)').forEach((el, i) => {
    if (isInViewport(el)) {
      setTimeout(() => el.classList.add('visible'), i * 60);
    }
  });
}

window.addEventListener('scroll', handleReveal, { passive: true });
// Também dispara no resize (para rotação mobile)
window.addEventListener('resize', handleReveal);

/* =============================================
   FILTROS DE PRODUTOS
   ============================================= */
const filtros = document.querySelectorAll('.btn-filtro');
const produtos = document.querySelectorAll('.produto-item');

filtros.forEach(btn => {
  btn.addEventListener('click', function () {
    // Remover active de todos
    filtros.forEach(b => b.classList.remove('active'));
    this.classList.add('active');

    const filtro = this.dataset.filter;

    produtos.forEach(item => {
      if (filtro === 'todos' || item.dataset.categoria === filtro) {
        item.classList.remove('hidden');
        // Reativar animação
        item.classList.remove('visible');
        setTimeout(() => item.classList.add('visible'), 100);
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

/* =============================================
   FORMULÁRIO DE AGENDAMENTO — WhatsApp
   ============================================= */
const agendForm = document.getElementById('agendForm');

if (agendForm) {
  agendForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Capturar campos
    const nome      = document.getElementById('nome');
    const telefone  = document.getElementById('telefone');
    const produto   = document.getElementById('produto');
    const tamanho   = document.getElementById('tamanho');
    const quantidade = document.getElementById('quantidade');
    const data      = document.getElementById('data');
    const horario   = document.getElementById('horario');
    const obs       = document.getElementById('obs');

    // Validação
    let valid = true;

    const campos = [
      { el: nome,      msg: nome.nextElementSibling },
      { el: telefone,  msg: telefone.nextElementSibling },
      { el: produto,   msg: produto.nextElementSibling },
      { el: tamanho,   msg: tamanho.nextElementSibling },
      { el: quantidade, msg: quantidade.nextElementSibling },
    ];

    campos.forEach(({ el, msg }) => {
      if (!el.value.trim()) {
        el.classList.add('invalid');
        if (msg) msg.classList.add('show');
        valid = false;
      } else {
        el.classList.remove('invalid');
        if (msg) msg.classList.remove('show');
      }
    });

    // Validação de telefone (mínimo 10 dígitos)
    const telDigits = telefone.value.replace(/\D/g, '');
    if (telDigits.length < 10) {
      telefone.classList.add('invalid');
      const msg = telefone.nextElementSibling;
      if (msg) { msg.textContent = 'Telefone inválido. Use DDD + número.'; msg.classList.add('show'); }
      valid = false;
    }

    if (!valid) {
      // Scroll para o primeiro campo inválido
      const firstInvalid = agendForm.querySelector('.invalid');
      if (firstInvalid) {
        const y = firstInvalid.getBoundingClientRect().top + window.scrollY - 120;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
      return;
    }

    // Formatar data
    const dataFormatada = data.value
      ? new Date(data.value + 'T00:00:00').toLocaleDateString('pt-BR')
      : 'A definir';

    // Formatar horário
    const horarioFormatado = horario.value || 'A definir';

    // Montar mensagem
    const mensagem = `Olá Garoto Style! 👋

Gostaria de fazer um agendamento/pedido:

👤 *Nome:* ${nome.value.trim()}
📱 *Telefone:* ${telefone.value.trim()}
👕 *Produto:* ${produto.value}
📏 *Tamanho:* ${tamanho.value}
🔢 *Quantidade:* ${quantidade.value}
📅 *Data desejada:* ${dataFormatada}
⏰ *Horário:* ${horarioFormatado}
📝 *Observações:* ${obs.value.trim() || 'Nenhuma'}

Gostaria de mais informações. 🙏`;

    // Codificar e abrir WhatsApp
    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');

    // Feedback visual no botão
    const btn = document.getElementById('btnEnviar');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="bi bi-check-circle me-2"></i>Enviando...';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.disabled = false;
      // Limpar formulário
      agendForm.reset();
    }, 2500);
  });
}

/* Máscara de telefone */
const telInput = document.getElementById('telefone');
if (telInput) {
  telInput.addEventListener('input', function () {
    let v = this.value.replace(/\D/g, '');
    if (v.length > 11) v = v.slice(0, 11);
    if (v.length > 6) {
      v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
    } else if (v.length > 2) {
      v = `(${v.slice(0,2)}) ${v.slice(2)}`;
    } else if (v.length > 0) {
      v = `(${v}`;
    }
    this.value = v;
  });
}

/* Limpar invalid ao digitar */
document.querySelectorAll('.form-control-gs').forEach(input => {
  input.addEventListener('input', function () {
    this.classList.remove('invalid');
    const msg = this.nextElementSibling;
    if (msg && msg.classList.contains('invalid-msg')) {
      msg.classList.remove('show');
    }
  });
});

/* =============================================
   VOLTAR AO TOPO
   ============================================= */
const backTop = document.getElementById('backTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backTop.classList.add('show');
  } else {
    backTop.classList.remove('show');
  }
}, { passive: true });

if (backTop) {
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* =============================================
   ACCORDION FAQ — Ícone rotação
   ============================================= */
document.querySelectorAll('.accordion-btn-gs').forEach(btn => {
  btn.addEventListener('click', function () {
    const isExpanded = this.getAttribute('aria-expanded') === 'true';
    // O Bootstrap cuida do collapse, mas adicionamos aria-expanded manualmente
    // para controlar o ícone via CSS
    this.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
  });
});

/* Sincronizar com eventos do Bootstrap */
document.querySelectorAll('[data-bs-toggle="collapse"]').forEach(btn => {
  const targetId = btn.getAttribute('data-bs-target');
  const target = document.querySelector(targetId);
  if (!target) return;

  target.addEventListener('show.bs.collapse', () => {
    btn.setAttribute('aria-expanded', 'true');
  });
  target.addEventListener('hide.bs.collapse', () => {
    btn.setAttribute('aria-expanded', 'false');
  });
});

/* =============================================
   NAVBAR ATIVA — Highlight baseado em scroll
   ============================================= */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('#navMenu .nav-link');

function updateActiveNav() {
  let current = '';
  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top <= 120) current = section.id;
  });

  navLinks.forEach(link => {
    link.classList.remove('active-link');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active-link');
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

/* =============================================
   TICKER — garantir animação contínua
   ============================================= */
// Duplicar conteúdo do ticker se necessário
const tickerTrack = document.querySelector('.ticker-track');
if (tickerTrack) {
  const original = tickerTrack.innerHTML;
  tickerTrack.innerHTML = original + original;
}

/* =============================================
   NEWSLETTER FOOTER — simples
   ============================================= */
const footerSubBtn = document.querySelector('.footer-sub-btn');
const footerInput = document.querySelector('.footer-input');

if (footerSubBtn && footerInput) {
  footerSubBtn.addEventListener('click', () => {
    const email = footerInput.value.trim();
    if (!email || !email.includes('@')) {
      footerInput.style.borderColor = 'var(--gs-red)';
      setTimeout(() => footerInput.style.borderColor = '', 1500);
      return;
    }
    footerSubBtn.innerHTML = '<i class="bi bi-check-lg"></i>';
    footerSubBtn.style.background = '#25D366';
    footerInput.value = '';
    setTimeout(() => {
      footerSubBtn.innerHTML = '<i class="bi bi-send-fill"></i>';
      footerSubBtn.style.background = '';
    }, 3000);
  });
}

/* =============================================
   INICIALIZAÇÃO
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
  // Dispara reveal para elementos já visíveis
  setTimeout(handleReveal, CONFIG.loaderDuration + 100);
});
