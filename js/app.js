/* ==========================================================================
   DALMANUTA PROJETOS E INTERIORES — MOTOR INTERATIVO DO SITE (Vanilla JS)
   ========================================================================== */

(function () {
  "use strict";

  const CFG = window.DALMANUTA_CONFIG;
  if (!CFG) return;

  /* ---------- Utilitários de Formatação e WhatsApp ---------- */
  function formatarBRL(valor) {
    return "R$ " + Number(valor).toLocaleString("pt-BR");
  }

  function nomePaginaAtual() {
    return document.body.getAttribute("data-pagina") || document.title.split("—")[0].trim() || "Site";
  }

  function gerarUrlWhatsApp(mensagemPersonalizada) {
    const num = (CFG.contato.whatsappNumero || "").replace(/\D/g, "");
    const origem = nomePaginaAtual();
    const texto = mensagemPersonalizada ||
      `Oi! Vim pela página "${origem}" do site da Dalmanuta. Quero tirar uma dúvida sobre o projeto da minha casa ou ambiente.`;
    return `https://wa.me/${num}?text=${encodeURIComponent(texto)}`;
  }

  window.DalmanutaWA = gerarUrlWhatsApp;

  /* ---------- 1. Cabeçalho, Rodapé, WhatsApp Flutuante e Cookies ---------- */
  function renderizarChromeGlobal() {
    const paginaId = document.body.getAttribute("data-nav") || "inicio";

    const linksNav = [
      { id: "casas", href: "casas.html", texto: "Casas" },
      { id: "interiores", href: "interiores.html", texto: "Interiores" },
      { id: "como-funciona", href: "como-funciona.html", texto: "Como funciona" },
      { id: "modelos", href: "modelos.html", texto: "Modelos" },
      { id: "sobre", href: "sobre.html", texto: "Sobre" },
      { id: "faq", href: "faq.html", texto: "Dúvidas" },
      { id: "briefing", href: "briefing.html", texto: "Briefing" }
    ];

    const headerEl = document.getElementById("site-header");
    if (headerEl) {
      const navHtml = linksNav.map(l =>
        `<a href="${l.href}" ${l.id === paginaId ? 'aria-current="page"' : ""}>${l.texto}</a>`
      ).join("");

      headerEl.innerHTML = `
        <div class="container header-inner">
          <a href="index.html" class="brand-link" aria-label="Dalmanuta Projetos e Interiores — Página inicial">
            <img src="assets/marca/assinatura-cor.svg" alt="Dalmanuta Projetos e Interiores" class="logo-desktop" width="210" height="46" />
            <img src="assets/marca/nome-cor.svg" alt="Dalmanuta" class="logo-mobile" width="154" height="28" />
          </a>
          <nav class="nav-links" aria-label="Navegação principal">${navHtml}</nav>
          <div class="header-actions">
            <a href="index.html#pacotes" class="btn btn-primario" id="header-cta-pacotes">Ver pacotes</a>
            <button type="button" class="menu-toggle" id="btn-menu-mobile" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Abrir menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
            </button>
          </div>
        </div>
        <div class="mobile-drawer" id="mobile-drawer">
          <nav aria-label="Menu celular">
            <a href="index.html" ${paginaId === "inicio" ? 'aria-current="page"' : ""}>Início</a>
            ${navHtml}
          </nav>
        </div>
      `;

      const btnMenu = document.getElementById("btn-menu-mobile");
      const drawer = document.getElementById("mobile-drawer");
      if (btnMenu && drawer) {
        btnMenu.addEventListener("click", function () {
          const aberto = drawer.classList.toggle("aberto");
          btnMenu.setAttribute("aria-expanded", String(aberto));
        });
      }
    }

    const footerEl = document.getElementById("site-footer");
    if (footerEl) {
      const waFooter = gerarUrlWhatsApp(
        `Oi! Vim pelo rodapé da página "${nomePaginaAtual()}" da Dalmanuta e gostaria de conversar sobre meu projeto.`
      );
      footerEl.innerHTML = `
        <div class="container">
          <div class="footer-grid">
            <div>
              <img src="assets/marca/assinatura-branca.svg" alt="Dalmanuta Projetos e Interiores" width="215" height="48" style="margin-bottom: 16px;" />
              <p style="font-size: 0.94rem; color: var(--espuma); opacity: 0.9; max-width: 320px;">
                Projetamos sua casa e seus interiores 100% online, com preço fixo aberto na tela e RRT de projeto, em qualquer cidade do Brasil.
              </p>
            </div>
            <div>
              <h4 style="font-size: 0.95rem; margin-bottom: 12px; color: var(--sol);">Serviços e Preços</h4>
              <ul class="footer-lista">
                <li><a href="casas.html">Projeto de Casa (a partir de R$ 1.999)</a></li>
                <li><a href="interiores.html">Interiores e Ambientes (a partir de R$ 199)</a></li>
                <li><a href="como-funciona.html">Como funciona online</a></li>
                <li><a href="modelos.html">Casas e ambientes-modelo</a></li>
              </ul>
            </div>
            <div>
              <h4 style="font-size: 0.95rem; margin-bottom: 12px; color: var(--sol);">Institucional</h4>
              <ul class="footer-lista">
                <li><a href="sobre.html">Sobre e a história do nome</a></li>
                <li><a href="faq.html">Perguntas frequentes</a></li>
                <li><a href="briefing.html">Enviar briefing do projeto</a></li>
                <li><a href="termos.html">Termos, CDC 7 dias e Privacidade</a></li>
              </ul>
            </div>
            <div>
              <h4 style="font-size: 0.95rem; margin-bottom: 12px; color: var(--sol);">Fale com a equipe</h4>
              <ul class="footer-lista">
                <li><a href="${waFooter}" target="_blank" rel="noopener">WhatsApp: ${CFG.contato.whatsappExibicao}</a></li>
                <li><a href="mailto:${CFG.contato.email}">${CFG.contato.email}</a></li>
                <li><a href="${CFG.contato.instagramUrl}" target="_blank" rel="noopener">Instagram: ${CFG.contato.instagramHandle}</a></li>
              </ul>
            </div>
          </div>
          <div style="padding-top: 24px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; font-size: 0.84rem; color: var(--espuma); opacity: 0.82;">
            <div>© ${new Date().getFullYear()} ${CFG.marca.nome} · CNPJ ${CFG.contato.cnpj} · ${CFG.contato.registroCau}</div>
            <div>Escopo técnico: entrega de projeto com RRT de projeto (aprovação municipal contratada à parte com profissional local).</div>
          </div>
        </div>
      `;
    }

    // Atualizar todos os botões genéricos [data-wa]
    document.querySelectorAll("[data-wa]").forEach(function (el) {
      const msg = el.getAttribute("data-wa");
      const textoFinal = msg
        ? `${msg} (Vim pela página: ${nomePaginaAtual()})`
        : `Oi! Vim pela página "${nomePaginaAtual()}" da Dalmanuta. Você pode me ajudar a escolher a faixa do meu projeto?`;
      el.setAttribute("href", gerarUrlWhatsApp(textoFinal));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    });

    // Botão flutuante inteligente de WhatsApp
    if (!document.getElementById("whatsapp-flutuante")) {
      const btnWa = document.createElement("a");
      btnWa.id = "whatsapp-flutuante";
      btnWa.className = "whatsapp-flutuante";
      btnWa.href = gerarUrlWhatsApp(
        `Oi! Estou navegando na página "${nomePaginaAtual()}" do site da Dalmanuta. Quero tirar uma dúvida antes de fechar meu pacote.`
      );
      btnWa.target = "_blank";
      btnWa.rel = "noopener";
      btnWa.setAttribute("aria-label", "Falar no WhatsApp com a Dalmanuta");
      btnWa.innerHTML = `<span class="whatsapp-ponto"></span><span>WhatsApp</span>`;
      document.body.appendChild(btnWa);
    }

    // Banner LGPD de Cookies & Analytics
    try {
      const consent = localStorage.getItem("dalmanuta_cookies_v1");
      if (!consent) {
        const banner = document.createElement("div");
        banner.className = "cookie-banner visivel";
        banner.id = "cookie-banner";
        banner.innerHTML = `
          <div style="display:flex; flex-direction:column; gap:10px;">
            <div>Usamos cookies essenciais e de medição (Analytics e anúncios) para melhorar o atendimento, conforme nossa <a href="termos.html#privacidade" style="font-weight:700; text-decoration:underline;">Política de Privacidade (LGPD)</a>.</div>
            <div style="display:flex; gap:8px; justify-content:flex-end;">
              <button type="button" id="btn-cookie-essencial" class="btn btn-secundario" style="padding:7px 14px; font-size:0.82rem;">Só essenciais</button>
              <button type="button" id="btn-cookie-aceitar" class="btn btn-primario" style="padding:7px 16px; font-size:0.82rem;">Aceitar</button>
            </div>
          </div>
        `;
        document.body.appendChild(banner);
        document.getElementById("btn-cookie-aceitar").addEventListener("click", function () {
          localStorage.setItem("dalmanuta_cookies_v1", "all");
          banner.remove();
          inicializarMedicao();
        });
        document.getElementById("btn-cookie-essencial").addEventListener("click", function () {
          localStorage.setItem("dalmanuta_cookies_v1", "essential");
          banner.remove();
        });
      } else if (consent === "all") {
        inicializarMedicao();
      }
    } catch (_) {}
  }

  function inicializarMedicao() {
    // Dispara GA4 / Meta Pixel se os IDs estiverem preenchidos em dados-site.js
    if (CFG.analytics.ga4Id && !window.__dlmGaLoaded) {
      window.__dlmGaLoaded = true;
      const s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + CFG.analytics.ga4Id;
      document.head.appendChild(s);
    }
  }

  /* ---------- 2. Hero Multi-Camadas Parallax ---------- */
  function inicializarHeroParallax() {
    const palco = document.getElementById("hero-palco-camadas");
    if (!palco) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    palco.addEventListener("pointermove", function (e) {
      const r = palco.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      palco.style.setProperty("--mx", nx.toFixed(3));
      palco.style.setProperty("--my", ny.toFixed(3));
    });

    palco.addEventListener("pointerleave", function () {
      palco.style.setProperty("--mx", "0");
      palco.style.setProperty("--my", "0");
    });

    window.addEventListener("scroll", function () {
      const y = Math.min(window.scrollY, 500);
      palco.style.setProperty("--sy", (y * 0.25).toFixed(1));
    }, { passive: true });
  }

  /* ---------- 3. Cartões de Pacotes de Casa & Calculadora ao Vivo ---------- */
  function inicializarPacotesECalculadoraCasa() {
    const gradeEl = document.getElementById("grade-pacotes-casa");
    if (gradeEl) {
      gradeEl.innerHTML = CFG.pacotesCasa.map(function (p) {
        const totalComInt = p.precoCasa + p.adicionalInteriores;
        const msgCasa = `Oi! Vim pela página "${nomePaginaAtual()}" da Dalmanuta. Quero fechar o pacote "${p.faixaCurta}" (${formatarBRL(p.precoCasa)}, ou ${formatarBRL(totalComInt)} com interiores de todos os ambientes).`;
        return `
          <article class="cartao-pacote ${p.destaque ? "destaque" : ""}">
            ${p.selo ? `<span class="selo-pacote">${p.selo}</span>` : ""}
            <div>
              <div class="etiqueta-secao" style="margin-bottom: 4px;">Projeto sob medida</div>
              <h3 style="margin-bottom: 6px;">${p.rotulo}</h3>
              <div class="preco-grande tabular">${formatarBRL(p.precoCasa)}</div>
              <div style="font-size: 0.88rem; color: var(--grafite-suave);">Só o projeto da casa com RRT</div>
              <div class="adicional-pilula tabular">
                <span>+ Interiores da casa toda:</span>
                <strong style="color: var(--lago);">+ ${formatarBRL(p.adicionalInteriores)}</strong>
              </div>
              <p style="font-size: 0.93rem; color: var(--grafite); margin-bottom: 16px;">${p.idealPara}</p>
              <ul class="lista-check">
                ${p.exemplos.map(item => `<li><span>${item}</span></li>`).join("")}
                <li><span>Estudo em 3D + PDF, DWG e RRT de projeto</span></li>
              </ul>
            </div>
            <div style="display:flex; flex-direction:column; gap:8px;">
              <a href="${gerarUrlWhatsApp(msgCasa)}" target="_blank" rel="noopener" class="btn btn-primario btn-bloco">
                Quero esta faixa
              </a>
              <button type="button" class="btn btn-secundario btn-bloco" data-selecionar-faixa="${p.id}" style="padding: 10px 18px; font-size: 0.88rem;">
                Simular na calculadora
              </button>
            </div>
          </article>
        `;
      }).join("");
    }

    // Calculadora de Casa
    const calcRoot = document.getElementById("calculadora-casa");
    if (!calcRoot) return;

    const slider = document.getElementById("calc-slider-area");
    const areaTxt = document.getElementById("calc-area-lida");
    const chkInt = document.getElementById("calc-chk-interiores");
    const btnsFaixa = calcRoot.querySelectorAll("[data-faixa-btn]");
    const resTitulo = document.getElementById("calc-res-faixa");
    const resValor = document.getElementById("calc-res-valor");
    const resDetalhe = document.getElementById("calc-res-detalhe");
    const resCta = document.getElementById("calc-res-cta");

    function atualizarPorArea(area) {
      const m2 = Number(area);
      const comInteriores = chkInt ? chkInt.checked : true;

      if (areaTxt) {
        areaTxt.textContent = m2 > 300 ? "Acima de 300 m²" : `${m2} m²`;
      }

      let faixaAtiva = "acima-300";
      let pacote = null;
      if (m2 <= 100) { pacote = CFG.pacotesCasa[0]; faixaAtiva = pacote.id; }
      else if (m2 <= 200) { pacote = CFG.pacotesCasa[1]; faixaAtiva = pacote.id; }
      else if (m2 <= 300) { pacote = CFG.pacotesCasa[2]; faixaAtiva = pacote.id; }

      btnsFaixa.forEach(b => {
        b.classList.toggle("ativo", b.getAttribute("data-faixa-btn") === faixaAtiva);
      });

      if (!pacote) {
        resTitulo.textContent = "Casa acima de 300 m²";
        resValor.textContent = "Sob consulta";
        resDetalhe.textContent = "Projetamos casas de qualquer metragem! Fale com nossa equipe no WhatsApp para receber o valor fixo da sua área.";
        const msg = `Oi! Vim da calculadora na página "${nomePaginaAtual()}" da Dalmanuta. Quero construir uma casa acima de 300 m²${comInteriores ? " com interiores completos" : ""} e gostaria de consultar o valor fixo.`;
        resCta.textContent = "Consultar no WhatsApp";
        resCta.href = gerarUrlWhatsApp(msg);
        return;
      }

      const total = pacote.precoCasa + (comInteriores ? pacote.adicionalInteriores : 0);
      resTitulo.textContent = `${pacote.faixaCurta}${comInteriores ? " + Interiores completos" : " (só o projeto da casa)"}`;
      resValor.textContent = formatarBRL(total);
      resDetalhe.textContent = comInteriores
        ? `${formatarBRL(pacote.precoCasa)} da casa + ${formatarBRL(pacote.adicionalInteriores)} pelos interiores de todos os ambientes. Inclui 3D, PDF, DWG e RRT.`
        : `Projeto sob medida com estudo 3D, plantas técnicas em PDF/DWG e RRT. (Adicione interiores da casa toda por apenas + ${formatarBRL(pacote.adicionalInteriores)}).`;

      const msg = `Oi! Simulei na calculadora da página "${nomePaginaAtual()}" da Dalmanuta:\n• Área aproximada: ~${m2} m² (${pacote.rotulo})\n• Escopo: Projeto da casa${comInteriores ? " + Interiores de todos os ambientes" : " (sem interiores)"}\n• Valor fixo na tabela: ${formatarBRL(total)}\nQuero saber como fechar meu pacote!`;
      resCta.textContent = "Fechar pacote no WhatsApp";
      resCta.href = gerarUrlWhatsApp(msg);
    }

    if (slider) {
      slider.addEventListener("input", () => atualizarPorArea(slider.value));
    }
    if (chkInt) {
      chkInt.addEventListener("change", () => atualizarPorArea(slider ? slider.value : 150));
    }
    btnsFaixa.forEach(btn => {
      btn.addEventListener("click", function () {
        const alvo = btn.getAttribute("data-area-alvo");
        if (slider && alvo) {
          slider.value = alvo;
          atualizarPorArea(alvo);
        }
      });
    });

    document.querySelectorAll("[data-selecionar-faixa]").forEach(btn => {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-selecionar-faixa");
        const mapa = { "ate-100": 85, "100-a-200": 155, "200-a-300": 245 };
        if (slider && mapa[id]) {
          slider.value = mapa[id];
          atualizarPorArea(mapa[id]);
          calcRoot.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });

    atualizarPorArea(slider ? slider.value : 155);
  }

  /* ---------- 4. Calculadora de Ambientes Avulsos (Regra 1–3 vs. 4+ e >50m²) ---------- */
  function inicializarCalculadoraAmbientes() {
    const box = document.getElementById("simulador-ambientes");
    if (!box) return;

    let qtdAte25 = 1;
    let qtd25a50 = 0;

    const elQtd25 = document.getElementById("qtd-amb-25");
    const elQtd50 = document.getElementById("qtd-amb-50");
    const chkMaior50 = document.getElementById("chk-amb-maior50");
    const elTotal = document.getElementById("amb-valor-total");
    const elResumo = document.getElementById("amb-texto-resumo");
    const elCta = document.getElementById("amb-btn-wa");

    function atualizar() {
      if (elQtd25) elQtd25.textContent = String(qtdAte25);
      if (elQtd50) elQtd50.textContent = String(qtd25a50);

      const maior50 = chkMaior50 && chkMaior50.checked;
      const totalAmb = qtdAte25 + qtd25a50;

      if (maior50) {
        elTotal.textContent = "Sob consulta";
        elResumo.textContent = "Para ambientes acima de 50 m² (ou combinados com outros cômodos), nossa equipe confirma o valor fechado direto pelo WhatsApp.";
        elCta.textContent = "Consultar ambiente > 50 m² no WhatsApp";
        elCta.href = gerarUrlWhatsApp(
          `Oi! Vim da página "${nomePaginaAtual()}" da Dalmanuta. Tenho um ambiente acima de 50 m²${totalAmb > 0 ? ` (além de ${totalAmb} ambiente(s) menores)` : ""} e quero consultar o valor fixo de interiores.`
        );
        return;
      }

      if (totalAmb === 0) {
        elTotal.textContent = "R$ 0";
        elResumo.textContent = "Adicione pelo menos 1 ambiente para calcular o valor fixo.";
        elCta.textContent = "Escolher ambientes no WhatsApp";
        elCta.href = gerarUrlWhatsApp(`Oi! Quero fazer o projeto de interiores de ambientes avulsos com a Dalmanuta.`);
        return;
      }

      // Regra aprovada: 1 a 3 ambientes = valor unitário de 1 ambiente; 4+ (acima de 3) = desconto!
      const temDesconto = totalAmb > 3;
      const unit25 = temDesconto ? 199 : 249;
      const unit50 = temDesconto ? 299 : 349;
      const valorTotal = qtdAte25 * unit25 + qtd25a50 * unit50;
      const economia = temDesconto ? (qtdAte25 * (249 - 199) + qtd25a50 * (349 - 299)) : 0;

      elTotal.textContent = formatarBRL(valorTotal);
      elResumo.textContent = temDesconto
        ? `${totalAmb} ambientes selecionados — desconto para acima de 3 ambientes aplicado (${formatarBRL(unit25)} até 25 m² / ${formatarBRL(unit50)} de 25 a 50 m² · economia de ${formatarBRL(economia)}).`
        : `${totalAmb} ambiente(s) selecionado(s). Dica: acima de 3 ambientes (4 ou mais), cada ambiente cai para R$ 199 (até 25 m²) ou R$ 299 (25 a 50 m²)!`;

      const partes = [];
      if (qtdAte25 > 0) partes.push(`${qtdAte25} ambiente(s) até 25 m² (${formatarBRL(unit25)} cada)`);
      if (qtd25a50 > 0) partes.push(`${qtd25a50} ambiente(s) de 25 a 50 m² (${formatarBRL(unit50)} cada)`);

      elCta.textContent = "Fechar estes ambientes no WhatsApp";
      elCta.href = gerarUrlWhatsApp(
        `Oi! Simulei interiores por ambiente na página "${nomePaginaAtual()}" da Dalmanuta:\n• ${partes.join(" + ")}\n• Total fixo: ${formatarBRL(valorTotal)}\nQuero combinar os próximos passos!`
      );
    }

    box.querySelectorAll("[data-amb-acao]").forEach(btn => {
      btn.addEventListener("click", function () {
        const acao = btn.getAttribute("data-amb-acao");
        if (acao === "mais-25") qtdAte25 = Math.min(15, qtdAte25 + 1);
        if (acao === "menos-25") qtdAte25 = Math.max(0, qtdAte25 - 1);
        if (acao === "mais-50") qtd25a50 = Math.min(15, qtd25a50 + 1);
        if (acao === "menos-50") qtd25a50 = Math.max(0, qtd25a50 - 1);
        atualizar();
      });
    });

    if (chkMaior50) chkMaior50.addEventListener("change", atualizar);
    atualizar();
  }

  /* ---------- 5. Raio-X Interativo em 2 Camadas (Prancha CAD ↔ Estudo 3D) ---------- */
  function inicializarRaioX() {
    const wrap = document.getElementById("raiox-interativo");
    if (!wrap) return;

    const cenas = {
      casa: {
        img3d: "assets/imagens/casa-galileia-3d.webp",
        imgCad: "assets/imagens/casa-galileia-prancha.webp",
        alt3d: "Estudo em 3D da Casa Galileia 158 m²",
        altCad: "Prancha técnica CAD com cotas e níveis da Casa Galileia",
        etiquetaEsq: "Camada 1 · Prancha Técnica (PDF + DWG)",
        etiquetaDir: "Camada 2 · Estudo em 3D",
        hotspots: [
          { x: "32%", y: "24%", titulo: "Cobertura e Beirais Cotados", texto: "Inclinação, níveis de cumeeira e proteção das janelas contra chuva e sol forte." },
          { x: "42%", y: "58%", titulo: "Esquadrias e Iluminação Natural", texto: "Medidas exatas de portas e janelas para orçamento direto em serralheria ou madeireira." },
          { x: "78%", y: "66%", titulo: "Implantação no Lote + RRT", texto: "Níveis de calçada (0.00 e +0.45), recuos, acessos e RRT de projeto emitida no CAU." }
        ]
      },
      interiores: {
        img3d: "assets/imagens/interiores-integrado-3d.webp",
        imgCad: "assets/imagens/interiores-integrado-prancha.webp",
        alt3d: "Estudo em 3D de Sala e Cozinha Integradas",
        altCad: "Desenho técnico de marcenaria e pontos de iluminação",
        etiquetaEsq: "Camada 1 · Marcenaria e Pontos",
        etiquetaDir: "Camada 2 · Estudo em 3D",
        hotspots: [
          { x: "45%", y: "36%", titulo: "Marcenaria Pronta para Orçar", texto: "Vistas com abertura de portas, gavetões, torre quente e alturas ergonômicas de bancada." },
          { x: "50%", y: "15%", titulo: "Eixos de Iluminação e Tomadas", texto: "Posição alinhada de spots, pendente da mesa e pontos elétricos sem improviso na obra." },
          { x: "20%", y: "72%", titulo: "Layout e Lista de Compras", texto: "Medidas livres de circulação mais planilha com links e especificações de móveis e acabamentos." }
        ]
      }
    };

    const palco = document.getElementById("raiox-palco");
    const slider = document.getElementById("raiox-slider");
    const img3d = document.getElementById("raiox-img-3d");
    const imgCad = document.getElementById("raiox-img-cad");
    const etqEsq = document.getElementById("raiox-etq-esq");
    const etqDir = document.getElementById("raiox-etq-dir");
    const pinBox = document.getElementById("raiox-hotspots");
    const infoTitulo = document.getElementById("raiox-info-titulo");
    const infoTexto = document.getElementById("raiox-info-texto");
    const tabs = wrap.querySelectorAll("[data-raiox-cena]");

    let cenaAtual = wrap.getAttribute("data-cena-inicial") || "casa";

    function carregarCena(chave) {
      cenaAtual = chave;
      const c = cenas[chave];
      if (!c) return;

      tabs.forEach(t => t.classList.toggle("ativo", t.getAttribute("data-raiox-cena") === chave));
      img3d.src = c.img3d;
      img3d.alt = c.alt3d;
      imgCad.src = c.imgCad;
      imgCad.alt = c.altCad;
      if (etqEsq) etqEsq.textContent = c.etiquetaEsq;
      if (etqDir) etqDir.textContent = c.etiquetaDir;

      if (pinBox) {
        pinBox.innerHTML = c.hotspots.map((h, idx) => `
          <button type="button" class="raiox-hotspot ${idx === 0 ? "ativo" : ""}" style="left:${h.x}; top:${h.y};" data-pin="${idx}" aria-label="${h.titulo}">
            ${idx + 1}
          </button>
        `).join("");

        pinBox.querySelectorAll("[data-pin]").forEach(btn => {
          btn.addEventListener("click", function () {
            const i = Number(btn.getAttribute("data-pin"));
            pinBox.querySelectorAll("[data-pin]").forEach(b => b.classList.remove("ativo"));
            btn.classList.add("ativo");
            if (infoTitulo) infoTitulo.textContent = `${i + 1}. ${c.hotspots[i].titulo}`;
            if (infoTexto) infoTexto.textContent = c.hotspots[i].texto;
          });
        });

        if (infoTitulo) infoTitulo.textContent = `1. ${c.hotspots[0].titulo}`;
        if (infoTexto) infoTexto.textContent = c.hotspots[0].texto;
      }
    }

    if (slider && palco) {
      slider.addEventListener("input", function () {
        palco.style.setProperty("--corte", slider.value + "%");
      });
    }

    tabs.forEach(t => {
      t.addEventListener("click", () => carregarCena(t.getAttribute("data-raiox-cena")));
    });

    carregarCena(cenaAtual);
  }

  /* ---------- 6. Maquete Explodida em 3 Camadas Transparentes ---------- */
  function inicializarMaqueteExplodida() {
    const palco = document.getElementById("maquete-palco");
    if (!palco) return;

    const range = document.getElementById("maquete-slider-explodir");
    const botoesFoco = document.querySelectorAll("[data-foco-camada]");

    function definirFoco(foco) {
      if (foco === "todas") {
        palco.removeAttribute("data-foco");
      } else {
        palco.setAttribute("data-foco", foco);
      }
      botoesFoco.forEach(b => {
        b.classList.toggle("ativo", b.getAttribute("data-foco-camada") === foco);
      });
    }

    if (range) {
      range.addEventListener("input", function () {
        palco.removeAttribute("data-foco");
        botoesFoco.forEach(b => b.classList.toggle("ativo", b.getAttribute("data-foco-camada") === "todas"));
        palco.style.setProperty("--explodir", (Number(range.value) / 100).toFixed(2));
      });
    }

    botoesFoco.forEach(btn => {
      btn.addEventListener("click", function () {
        const f = btn.getAttribute("data-foco-camada");
        definirFoco(f);
      });
    });

    palco.querySelectorAll("[data-clique-camada]").forEach(img => {
      img.addEventListener("click", function () {
        const f = img.getAttribute("data-clique-camada");
        const atual = palco.getAttribute("data-foco");
        definirFoco(atual === f ? "todas" : f);
      });
    });
  }

  /* ---------- 7. Galeria de Modelos e Modal de Detalhes ---------- */
  function inicializarGaleriaModelos() {
    const grade = document.getElementById("grade-modelos");
    if (!grade) return;

    const limite = Number(grade.getAttribute("data-limite") || 0);
    const filtroTipo = grade.getAttribute("data-tipo-fixo") || "todos";
    let filtroAtual = filtroTipo;

    function renderizar(filtro) {
      filtroAtual = filtro;
      let lista = CFG.modelos.filter(function (m) {
        if (filtro === "todos") return true;
        if (filtro === "casa" || filtro === "interiores") return m.tipo === filtro;
        return m.faixaId === filtro;
      });

      if (limite > 0) lista = lista.slice(0, limite);

      grade.innerHTML = lista.map(function (m) {
        const textoPreco = m.tipo === "casa"
          ? `Pacote nesta faixa: ${formatarBRL(m.precoReferencia)}`
          : `1 a 3 amb.: ${formatarBRL(m.precoReferencia)} · 4+ amb.: ${formatarBRL(m.preco4Mais)}`;

        return `
          <article class="cartao-modelo" id="${m.slug}">
            <div class="modelo-midia">
              <img src="${m.imagem}" alt="${m.titulo} — ${m.seloImagem}" loading="lazy" width="640" height="480" />
              <span class="selo-3d">${m.seloImagem}</span>
              <span class="selo-metragem">${m.metragem}</span>
            </div>
            <div class="modelo-corpo">
              <div>
                <h3 style="font-size: 1.2rem; margin-bottom: 4px;">${m.titulo}</h3>
                <div style="font-size: 0.86rem; color: var(--grafite-suave); margin-bottom: 10px;">${m.subtitulo}</div>
                <p style="font-size: 0.93rem; color: var(--grafite); margin-bottom: 14px;">${m.resumo}</p>
              </div>
              <div>
                <div class="tabular" style="font-size: 0.92rem; font-weight: 700; color: var(--lago); background: var(--nevoa); padding: 8px 12px; border-radius: var(--raio-sm); margin-bottom: 12px;">
                  ${textoPreco}
                </div>
                <button type="button" class="btn btn-secundario btn-bloco" data-abrir-modelo="${m.slug}" style="padding: 10px 16px; font-size: 0.9rem;">
                  Ver programa e detalhes
                </button>
              </div>
            </div>
          </article>
        `;
      }).join("");

      grade.querySelectorAll("[data-abrir-modelo]").forEach(btn => {
        btn.addEventListener("click", () => abrirModalModelo(btn.getAttribute("data-abrir-modelo")));
      });
    }

    document.querySelectorAll("[data-filtro-modelo]").forEach(btn => {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-filtro-modelo]").forEach(b => b.classList.remove("ativo"));
        btn.classList.add("ativo");
        renderizar(btn.getAttribute("data-filtro-modelo"));
      });
    });

    renderizar(filtroAtual);

    if (window.location.hash) {
      const slug = window.location.hash.replace("#", "");
      if (CFG.modelos.some(m => m.slug === slug)) {
        abrirModalModelo(slug);
      }
    }
  }

  function abrirModalModelo(slug) {
    const m = CFG.modelos.find(x => x.slug === slug);
    if (!m) return;

    let backdrop = document.getElementById("modal-modelo");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "modal-modelo";
      backdrop.className = "modal-backdrop";
      document.body.appendChild(backdrop);
      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) backdrop.classList.remove("aberto");
      });
    }

    const msgWa = `Oi! Gostei da referência "${m.titulo}" na página "${nomePaginaAtual()}" da Dalmanuta e quero fazer um projeto sob medida para mim nessa faixa (${formatarBRL(m.precoReferencia)}).`;

    backdrop.innerHTML = `
      <div class="modal-caixa" role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
        <div style="position:relative; aspect-ratio: 16/9; background: var(--areia); overflow:hidden;">
          <img src="${m.imagem}" alt="${m.titulo}" style="width:100%; height:100%; object-fit:cover;" />
          <span class="selo-3d">${m.seloImagem}</span>
          <button type="button" id="fechar-modal-modelo" aria-label="Fechar" style="position:absolute; top:12px; left:12px; background:var(--lago); color:var(--branco); border:none; border-radius:999px; padding:7px 14px; font-weight:700; cursor:pointer;">← Voltar</button>
        </div>
        <div style="padding: 26px 24px;">
          <div class="etiqueta-secao">${m.tipo === "casa" ? "Referência de Projeto de Casa" : "Referência de Projeto de Interiores"}</div>
          <h3 id="modal-titulo" style="font-size: 1.55rem; margin-bottom: 6px;">${m.titulo}</h3>
          <p style="color: var(--grafite-suave); font-size: 0.95rem; margin-bottom: 16px;">${m.subtitulo}</p>
          <p>${m.resumo}</p>
          <h4 style="font-size: 1rem; margin-top: 18px; margin-bottom: 10px;">O que este estudo contempla:</h4>
          <ul class="lista-check">
            ${m.ambientes.map(a => `<li><span>${a}</span></li>`).join("")}
          </ul>
          <div style="background: var(--areia); padding: 16px 18px; border-radius: var(--raio-md); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px;">
            <div>
              <div style="font-size:0.84rem; font-weight:700; color:var(--lago);">PROJETO SOB MEDIDA NESTA FAIXA</div>
              <div class="tabular" style="font-size:1.5rem; font-weight:800; color:var(--lago);">${formatarBRL(m.precoReferencia)}${m.adicionalInteriores ? ` <span style="font-size:0.9rem; font-weight:600; color:var(--grafite);">(+ ${formatarBRL(m.adicionalInteriores)} interiores)</span>` : ""}</div>
            </div>
            <a href="${gerarUrlWhatsApp(msgWa)}" target="_blank" rel="noopener" class="btn btn-primario">Quero meu projeto assim</a>
          </div>
        </div>
      </div>
    `;
    backdrop.classList.add("aberto");
    document.getElementById("fechar-modal-modelo").addEventListener("click", () => backdrop.classList.remove("aberto"));
  }

  /* ---------- 8. Perguntas Frequentes (Render + Busca) ---------- */
  function inicializarFaq() {
    const container = document.getElementById("lista-faq");
    if (!container) return;

    const campoBusca = document.getElementById("busca-faq");
    const limite = Number(container.getAttribute("data-limite") || 0);
    let catAtiva = "todas";

    function desenhar() {
      const termo = campoBusca ? campoBusca.value.trim().toLowerCase() : "";
      let itens = CFG.faq.filter(function (f) {
        const bateCat = catAtiva === "todas" || f.categoria === catAtiva;
        const bateTexto = !termo || f.pergunta.toLowerCase().includes(termo) || f.resposta.toLowerCase().includes(termo);
        return bateCat && bateTexto;
      });
      if (limite > 0) itens = itens.slice(0, limite);

      if (itens.length === 0) {
        container.innerHTML = `<div style="padding:20px; background:var(--branco); border-radius:var(--raio-md);">Nenhuma pergunta encontrada para esse termo. Chame nossa equipe no WhatsApp!</div>`;
        return;
      }

      container.innerHTML = itens.map((f, idx) => `
        <details class="item-faq" ${idx === 0 ? "open" : ""}>
          <summary>${f.pergunta}</summary>
          <div class="resposta-faq">${f.resposta}</div>
        </details>
      `).join("");
    }

    if (campoBusca) campoBusca.addEventListener("input", desenhar);
    document.querySelectorAll("[data-cat-faq]").forEach(btn => {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-cat-faq]").forEach(b => b.classList.remove("ativo"));
        btn.classList.add("ativo");
        catAtiva = btn.getAttribute("data-cat-faq");
        desenhar();
      });
    });

    desenhar();
  }

  /* ---------- 9. Formulário Interativo de Briefing Pós-Compra ---------- */
  function inicializarBriefing() {
    const form = document.getElementById("form-briefing");
    if (!form) return;

    const inputArq = document.getElementById("briefing-arquivos");
    const listaArq = document.getElementById("lista-arquivos-selecionados");
    const resultadoBox = document.getElementById("briefing-resumo-gerado");
    let nomesArquivos = [];

    if (inputArq && listaArq) {
      inputArq.addEventListener("change", function () {
        nomesArquivos = Array.from(inputArq.files || []).map(f => `${f.name} (${Math.max(1, Math.round(f.size / 1024))} KB)`);
        listaArq.innerHTML = nomesArquivos.length
          ? nomesArquivos.map(n => `<li style="margin-bottom:4px;">📎 ${n}</li>`).join("")
          : "<li>Nenhum arquivo selecionado ainda.</li>";
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const dados = new FormData(form);
      const obj = {
        dataEnvio: new Date().toLocaleDateString("pt-BR"),
        nome: dados.get("nome") || "",
        cidadeUf: dados.get("cidade") || "",
        whatsapp: dados.get("whatsapp") || "",
        tipoProjeto: dados.get("tipoProjeto") || "",
        medidasLoteOuAmbiente: dados.get("medidas") || "",
        regrasPrefeituraCondominio: dados.get("regras") || "",
        programaAmbientes: dados.get("programa") || "",
        linksReferencias: dados.get("referencias") || "",
        arquivosAnexados: nomesArquivos
      };

      const textoWa =
        `Oi! Preenchi o Briefing Online no site da Dalmanuta:\n` +
        `• Cliente: ${obj.nome} (${obj.cidadeUf})\n` +
        `• Pacote: ${obj.tipoProjeto}\n` +
        `• Medidas do lote/ambiente: ${obj.medidasLoteOuAmbiente}\n` +
        `• Parâmetros/Condomínio: ${obj.regrasPrefeituraCondominio || "A verificar"}\n` +
        `• O que desejo no projeto: ${obj.programaAmbientes}\n` +
        (nomesArquivos.length ? `• Arquivos separados para enviar aqui na conversa: ${nomesArquivos.length} arquivo(s)` : "");

      resultadoBox.style.display = "block";
      resultadoBox.innerHTML = `
        <div style="background: var(--nevoa); border: 2px solid var(--lago); border-radius: var(--raio-lg); padding: 24px;">
          <h3 style="margin-bottom: 8px;">Briefing organizado com sucesso!</h3>
          <p style="font-size: 0.95rem;">Clique abaixo para encaminhar este resumo estruturado direto para o WhatsApp de projetos e anexar suas fotos ou documentos do terreno na conversa.</p>
          <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:16px;">
            <a href="${gerarUrlWhatsApp(textoWa)}" target="_blank" rel="noopener" class="btn btn-primario">
              Enviar Briefing no WhatsApp
            </a>
            <button type="button" id="btn-baixar-briefing" class="btn btn-secundario">
              Baixar cópia (.json)
            </button>
          </div>
        </div>
      `;

      document.getElementById("btn-baixar-briefing").addEventListener("click", function () {
        const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `briefing-dalmanuta-${(obj.nome || "cliente").toLowerCase().replace(/\s+/g, "-")}.json`;
        a.click();
      });

      resultadoBox.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* ---------- Inicialização Geral ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    renderizarChromeGlobal();
    inicializarHeroParallax();
    inicializarPacotesECalculadoraCasa();
    inicializarCalculadoraAmbientes();
    inicializarRaioX();
    inicializarMaqueteExplodida();
    inicializarGaleriaModelos();
    inicializarFaq();
    inicializarBriefing();
  });
})();
