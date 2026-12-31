const INFO_CLASSES = {
  combatente: "Especialista em luta e resistência. É a classe com mais PV e menos PE e Sanidade.",
  especialista: "Versátil e treinado em muitas perícias. Tem PV, PE e Sanidade em nível intermediário.",
  ocultista: "Lida com o paranormal e rituais. É a classe com mais PE e Sanidade e menos PV."
};

// busca sem diferenciar maiúsculas e acentos
const semAcento = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* ---------- Listas com catálogo ---------- */
document.querySelectorAll(".lista").forEach(lista => {
  const id = lista.dataset.id;
  const chave = "lista-" + id;
  const box = lista.querySelector(".itens");
  const btnAdd = lista.querySelector(".btn-add");
  const opcoes = CATALOGO[id] || [];

  function salvarLista() {
    const dados = [...box.querySelectorAll(".item")].map(it => ({
      nome: it.querySelector(".item-nome").value,
      desc: it.querySelector(".item-desc").value,
      origem: it.dataset.origem === "1"
    }));
    localStorage.setItem(chave, JSON.stringify(dados));
  }

  function criarItem(nome = "", desc = "", origem = false) {
    const it = document.createElement("div");
    it.className = "item";
    if (origem) it.dataset.origem = "1";
    it.innerHTML = `
      <div class="item-topo">
        <input class="item-nome" type="text" placeholder="Nome">
        <button class="item-del" type="button" title="Remover">✕</button>
      </div>
      <textarea class="item-desc" rows="2" placeholder="Descrição"></textarea>`;
    it.querySelector(".item-nome").value = nome;
    it.querySelector(".item-desc").value = desc;
    it.querySelector(".item-del").addEventListener("click", () => {
      it.remove();
      salvarLista();
    });
    it.addEventListener("input", salvarLista);
    box.appendChild(it);
    return it;
  }

  lista._api = { box, criarItem, salvarLista };

  const painel = document.createElement("div");
  painel.className = "catalogo";
  painel.hidden = true;
  painel.innerHTML = `
    <input type="text" class="cat-busca" placeholder="Buscar pré-definidos...">
    <div class="cat-lista"></div>`;
  btnAdd.before(painel);

  const busca = painel.querySelector(".cat-busca");
  const catLista = painel.querySelector(".cat-lista");

  function montarOpcoes(filtro = "") {
    const f = semAcento(filtro.trim());
    catLista.innerHTML = "";

    const branco = document.createElement("button");
    branco.type = "button";
    branco.className = "cat-op cat-branco";
    branco.innerHTML = "<b>+ Em branco</b><small>Criar um item personalizado</small>";
    branco.addEventListener("click", () => escolher("", ""));
    catLista.appendChild(branco);

    opcoes
      .filter(([nome, desc]) => semAcento(nome + " " + desc).includes(f))
      .forEach(([nome, desc]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "cat-op";
        const t = document.createElement("b");
        t.textContent = nome;
        const s = document.createElement("small");
        s.textContent = desc;
        b.append(t, s);
        b.addEventListener("click", () => escolher(nome, desc));
        catLista.appendChild(b);
      });
  }

  function escolher(nome, desc) {
    const it = criarItem(nome, desc);
    salvarLista();
    fechar();
    it.querySelector(nome ? ".item-desc" : ".item-nome").focus({ preventScroll: true });
    it.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function abrir() {
    busca.value = "";
    montarOpcoes();
    painel.hidden = false;
    btnAdd.textContent = "Cancelar";
    busca.focus({ preventScroll: true });
  }

  function fechar() {
    painel.hidden = true;
    btnAdd.textContent = "+ Adicionar";
  }

  busca.addEventListener("input", () => montarOpcoes(busca.value));
  btnAdd.addEventListener("click", () => (painel.hidden ? abrir() : fechar()));

  let salvos = [];
  try { salvos = JSON.parse(localStorage.getItem(chave) || "[]"); } catch {}
  salvos.forEach(d => criarItem(d.nome, d.desc, d.origem));
});

/* ---------- Origem e classe ---------- */
function ligarInfo(el, obterTexto) {
  if (!el) return;
  const info = document.createElement("small");
  info.className = "info-catalogo";
  (el.closest("label") || el.parentElement).append(info);

  const atualizar = () => {
    const t = obterTexto(el.value);
    info.textContent = t;
    info.hidden = !t;
  };
  el.addEventListener("input", atualizar);
  el.addEventListener("change", atualizar);
  atualizar();
}

(function () {
  const origem = document.getElementById("origem");
  if (origem) {
    const dl = document.createElement("datalist");
    dl.id = "lista-origens";
    Object.keys(ORIGENS).forEach(nome => {
      const o = document.createElement("option");
      o.value = nome;
      dl.appendChild(o);
    });
    document.body.appendChild(dl);
    origem.setAttribute("list", "lista-origens");
    origem.setAttribute("autocomplete", "off");

    const porNome = {};
    Object.keys(ORIGENS).forEach(n => (porNome[n.toLowerCase()] = n));
    const achar = v => porNome[v.trim().toLowerCase()];

    ligarInfo(origem, v => {
      const n = achar(v);
      if (!n) return "";
      const [pericias, poder] = ORIGENS[n];
      return poder
        ? `Perícias treinadas: ${pericias}. Poder: ${poder}`
        : "Origem de Sobrevivendo ao Horror: anote perícias e poder conforme o livro.";
    });

    const listaHab = document.querySelector('.lista[data-id="habilidades"]');

    function aplicarPoderDeOrigem() {
      const api = listaHab && listaHab._api;
      if (!api) return;
      const n = achar(origem.value);
      const poder = n ? ORIGENS[n][1] : null;

      const marcados = [...api.box.querySelectorAll('.item[data-origem="1"]')];
      const jaTem = marcados.find(it => it.querySelector(".item-nome").value === poder);

      marcados.forEach(it => { if (it !== jaTem) it.remove(); });

      if (poder && !jaTem) {
        api.criarItem(poder, ORIGENS[n][2], true);
      }
      api.salvarLista();
    }

    origem.addEventListener("change", aplicarPoderDeOrigem);
  }

  ligarInfo(document.getElementById("classe"), v => INFO_CLASSES[v] || "");
})();
/* ---------- Trilha (depende da classe) ---------- */
(function () {
  const classe = document.getElementById("classe");
  const trilha = document.getElementById("trilha");
  const info = document.getElementById("trilha-info");
  const CHAVE = "ficha-trilha";

  function mostrar() {
    const t = TRILHAS[classe.value][trilha.value];
    info.hidden = !t;
    if (!t) return;
    const habs = t.hab.length
      ? t.hab.map((h, i) => `${[10, 40, 65, 99][i]}%: ${h}`).join(" · ")
      : "Habilidades: consulte o livro.";
    info.textContent = `${t.livro}. ${t.resumo}. ${habs}`;
  }

  function montar(escolhida = "") {
    trilha.replaceChildren(new Option("— escolha (NEX 10%) —", ""));
    Object.keys(TRILHAS[classe.value]).forEach(n => trilha.add(new Option(n, n)));
    trilha.value = escolhida;
    if (trilha.selectedIndex < 0) trilha.value = "";
    mostrar();
  }

  // a classe salva é restaurada depois (script.js), então lê a trilha agora
  const salva = localStorage.getItem(CHAVE) || "";
  classe.addEventListener("change", () => montar(trilha.value || salva));
  trilha.addEventListener("change", () => {
    localStorage.setItem(CHAVE, trilha.value);
    mostrar();
  });
  montar(salva);
})();
