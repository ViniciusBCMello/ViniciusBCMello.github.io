// Monta a página a partir de conteudo.js. Nenhum texto do site fica neste arquivo.
(function () {
  const $ = (sel) => document.querySelector(sel);
  const SVG = "http://www.w3.org/2000/svg";

  function el(tag, attrs, ...filhos) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "style") e.style.cssText = v;
      else e.setAttribute(k, v);
    }
    for (const f of filhos.flat()) if (f !== null && f !== undefined && f !== "") e.append(f);
    return e;
  }
  function svg(tag, attrs, ...filhos) {
    const e = document.createElementNS(SVG, tag);
    for (const [k, v] of Object.entries(attrs || {})) e.setAttribute(k, v);
    for (const f of filhos) e.append(f);
    return e;
  }

  const STATUS = {
    producao: "Em produção",
    encerrado: "Concluído",
    andamento: "Em desenvolvimento",
    preparando: "Versão pública em preparação",
  };
  const ICONE_LINK = { codigo: "mdi:github", relatorio: "mdi:file-document-outline", site: "mdi:open-in-new" };
  const linhaDe = (id) => LINHAS.find((l) => l.id === id);
  const projetosDa = (id) => PROJETOS.filter((p) => p.linha === id);
  const curto = (titulo) => titulo.split(",")[0];

  // ---------------------------------------------------------------- início
  $("#topo-nome").textContent = PERFIL.nome;
  $("#nome").textContent = PERFIL.nome;
  $("#papel").textContent = PERFIL.papel;
  $("#frase").textContent = PERFIL.frase;

  // Mapa: as linhas saem juntas de um terminal (os dados) e se abrem em 45°, como num mapa de metrô.
  (function mapa() {
    const m = $("#mapa");
    const legenda = $("#mapa-titulo");
    const legendaPadrao = legenda.textContent;
    const ys = [58, 146, 234, 322];
    const xIni = 24, xFeixe = 92, xEst0 = 268, xFim = 612, yCentro = 190, sep = 9;

    m.append(svg("rect", { class: "terminal", x: xIni - 8, y: yCentro - 2 * sep - 6, width: 16, height: 4 * sep + 12, rx: 8 }));

    LINHAS.forEach((linha, i) => {
      const y = ys[i];
      const s = yCentro + (i - 1.5) * sep;
      const xDiag = xFeixe + Math.abs(y - s);
      const g = svg("g", { class: "linha", style: `--cor:${linha.cor}; --i:${i}` });
      g.append(svg("path", { class: "tracado", d: `M${xIni} ${s} H${xFeixe} L${xDiag} ${y} H${xFim}`, pathLength: "1" }));
      // nome alinhado depois de todas as diagonais, para não cruzar a linha vizinha
      g.append(svg("text", { class: "linha-nome", x: xFeixe + Math.max(...ys.map((v) => Math.abs(v - yCentro))) + 24, y: y - 16 }, linha.nome));

      const ps = projetosDa(linha.id);
      ps.forEach((p, k) => {
        const x = ps.length === 1 ? xEst0 : xEst0 + k * ((xFim - 18 - xEst0) / (ps.length - 1));
        const a = svg("a", { href: `#p-${p.id}`, class: `estacao status-${p.status}`, style: `--k:${k}` },
          svg("title", {}, `${linha.nome}: ${p.titulo}`),
          svg("circle", { cx: x, cy: y, r: 9 })
        );
        const mostrar = () => (legenda.textContent = `${linha.nome}: ${p.titulo}`);
        a.addEventListener("mouseenter", mostrar);
        a.addEventListener("focus", mostrar);
        a.addEventListener("mouseleave", () => (legenda.textContent = legendaPadrao));
        a.addEventListener("blur", () => (legenda.textContent = legendaPadrao));
        g.append(a);
      });
      m.append(g);
    });
  })();

  // Números de prova: medido e estimado do projeto em destaque, mais a contagem de repositórios abertos.
  (function provas() {
    const destaque = PROJETOS.find((p) => p.evidencias.some((e) => e.tipo === "medido"));
    const abertos = PROJETOS.filter((p) => p.links.some((l) => l.tipo === "codigo" && l.url)).length;
    const itens = destaque.evidencias.slice(0, 2).map((e) => ({ ...e, alvo: destaque.id }));
    itens.push({ valor: String(abertos), texto: "projetos com código aberto", tipo: "codigo", alvo: null });
    itens.forEach((e) =>
      $("#provas").append(
        el("li", {},
          el("span", { class: `marca ${e.tipo}` }, e.valor),
          el("span", {}, e.alvo ? el("a", { href: `#p-${e.alvo}` }, e.texto) : e.texto)
        )
      )
    );
  })();

  // ---------------------------------------------------------------- sobre
  // Parágrafos ainda entre [colchetes] não aparecem: o site pode ir ao ar antes de todo texto estar pronto.
  PERFIL.sobre.filter((t) => !t.trim().startsWith("[")).forEach((t) => $("#sobre-texto").append(el("p", {}, t)));
  PERFIL.fatos.forEach((f) => $("#fatos").append(el("div", {}, el("dt", {}, f.rotulo), el("dd", {}, f.texto))));

  // ---------------------------------------------------------------- habilidades
  LINHAS.forEach((linha) => {
    $("#grupos").append(
      el("article", { class: "grupo", style: `--cor:${linha.cor}` },
        el("h3", {}, linha.titulo),
        el("p", { class: "contexto" }, linha.contexto),
        el("ul", { class: "ferramentas" },
          linha.ferramentas.map((f) => el("li", {}, el("iconify-icon", { icon: f.icone, "aria-hidden": "true", width: "20", height: "20" }), f.nome))
        ),
        el("p", { class: "onde" }, "Em: ",
          projetosDa(linha.id).flatMap((p, i, arr) => [el("a", { href: `#p-${p.id}` }, curto(p.titulo)), i < arr.length - 1 ? ", " : ""])
        )
      )
    );
  });

  // ---------------------------------------------------------------- projetos
  function evidencia(ev) {
    const dica = { medido: "medido em produção", estimado: "estimado", codigo: "no repositório" }[ev.tipo];
    return el("li", {}, el("span", { class: `marca ${ev.tipo}` }, ev.valor), " ", ev.texto, el("span", { class: "sr" }, ` (${dica})`));
  }
  function link(l) {
    const icone = el("iconify-icon", { icon: ICONE_LINK[l.tipo] || "mdi:link-variant", "aria-hidden": "true", width: "18", height: "18" });
    if (!l.url) return el("span", { class: "link-indisponivel" }, icone, `${l.texto}: em breve`);
    const externo = /^https?:/.test(l.url);
    return el("a", { href: l.url, target: externo ? "_blank" : null, rel: externo ? "noopener" : null }, icone, l.texto);
  }

  PROJETOS.forEach((p) => {
    const linha = linhaDe(p.linha);
    $("#lista").append(
      el("li", { id: `p-${p.id}`, class: `projeto status-${p.status}`, "data-linha": p.linha, style: `--cor:${linha.cor}` },
        el("span", { class: "no", "aria-hidden": "true" }),
        el("p", { class: "meta" }, el("span", { class: "meta-linha" }, linha.nome), el("span", { class: "status" }, STATUS[p.status])),
        el("h3", {}, p.titulo),
        el("p", { class: "problema" }, p.problema),
        p.evidencias.length ? el("ul", { class: "evidencias" }, p.evidencias.map(evidencia)) : null,
        el("p", { class: "stack" }, p.stack.join(", ")),
        p.links.length ? el("p", { class: "links" }, p.links.map(link)) : null
      )
    );
  });

  // Filtro por linha
  const botoes = [];
  function filtrar(id) {
    botoes.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.linha === id)));
    document.querySelectorAll(".projeto").forEach((li) => (li.hidden = id !== "todas" && li.dataset.linha !== id));
  }
  [{ id: "todas", nome: "Todas", cor: "var(--tinta)" }, ...LINHAS].forEach((l) => {
    const qtd = l.id === "todas" ? PROJETOS.length : projetosDa(l.id).length;
    const b = el("button", { type: "button", "data-linha": l.id, style: `--cor:${l.cor}`, "aria-pressed": String(l.id === "todas") },
      el("span", { class: "ponto", "aria-hidden": "true" }), l.nome, el("span", { class: "qtd" }, String(qtd)));
    b.addEventListener("click", () => filtrar(l.id));
    botoes.push(b);
    $("#filtro").append(b);
  });
  // Uma estação (ou link) que aponta para um projeto escondido pelo filtro limpa o filtro.
  function revelarAlvo() {
    const alvo = location.hash.startsWith("#p-") && document.querySelector(location.hash);
    if (alvo && alvo.hidden) { filtrar("todas"); alvo.scrollIntoView(); }
  }
  window.addEventListener("hashchange", revelarAlvo);

  // ---------------------------------------------------------------- contato
  PERFIL.contatos.forEach((c) => {
    const externo = /^https?:/.test(c.url);
    $("#contatos").append(el("li", {}, el("span", { class: "rotulo" }, c.rotulo),
      el("a", { href: c.url, target: externo ? "_blank" : null, rel: externo ? "noopener" : null }, c.texto)));
  });
  PERFIL.contatos.filter((c) => c.rotulo !== "E-mail").forEach((c) =>
    $("#rodape-links").append(el("a", { href: c.url, target: "_blank", rel: "noopener" }, c.rotulo))
  );
})();
