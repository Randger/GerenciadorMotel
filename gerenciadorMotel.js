const TOTAL_QUARTOS = 16;
const STORAGE_QUARTOS = "quartos";
const STORAGE_PRODUTOS = "produtosMotel";
const STORAGE_CONFIG = "configMotel";

const grade = document.getElementById("grade");
const modalConsumo = document.getElementById("modalConsumo");
const modalProdutos = document.getElementById("modalProdutos");
const modalQuartos = document.getElementById("modalQuartos");
const modalCheckout = document.getElementById("modalCheckout");

const produtoEl = document.getElementById("produto");
const produtoBuscaEl = document.getElementById("produto-busca");
const produtoOutroCamposEl = document.getElementById("produto-outro-campos");
const produtoOutroDescricaoEl = document.getElementById("produto-outro-descricao");
const produtoOutroValorEl = document.getElementById("produto-outro-valor");
const quantidadeEl = document.getElementById("quantidade");
const listaConsumoEl = document.getElementById("lista-consumo");
const totalConsumoEl = document.getElementById("total-consumo");
const totalQuartoEl = document.getElementById("total-quarto");
const totalGeralEl = document.getElementById("total-geral");
const modalTempoEl = document.getElementById("modal-tempo");
const modalTarifaEl = document.getElementById("modal-tarifa");
const botaoAdicionar = document.getElementById("botao-adicionar");
const botaoCheckout = document.getElementById("botao-checkout");
const botaoFechar = document.getElementById("botao-fechar");
const botaoConfirmarCheckout = document.getElementById("botao-confirmar-checkout");
const botaoCancelarCheckout = document.getElementById("botao-cancelar-checkout");
const modalTitle = document.getElementById("modal-title");
const botaoProdutos = document.getElementById("botao-produtos");
const botaoQuartos = document.getElementById("botao-quartos");

const listaProdutosEl = document.getElementById("lista-produtos");
const formProduto = document.getElementById("form-produto");
const produtoIdEl = document.getElementById("produto-id");
const produtoCategoriaEl = document.getElementById("produto-categoria");
const produtoNomeEl = document.getElementById("produto-nome");
const produtoPrecoEl = document.getElementById("produto-preco");
const botaoLimparProduto = document.getElementById("botao-limpar-produto");
const botaoFecharProdutos = document.getElementById("botao-fechar-produtos");

const listaQuartosConfigEl = document.getElementById("lista-quartos-config");
const listaTarifasEl = document.getElementById("lista-tarifas");
const formTarifas = document.getElementById("form-tarifas");
const botaoFecharQuartos = document.getElementById("botao-fechar-quartos");
const checkoutQuartoEl = document.getElementById("checkout-quarto");
const checkoutResumoEl = document.getElementById("checkout-resumo");
const checkoutEstadiaEl = document.getElementById("checkout-estadia");
const checkoutConsumoEl = document.getElementById("checkout-consumo");
const checkoutDescontoEl = document.getElementById("checkout-desconto");
const checkoutTotalEl = document.getElementById("checkout-total");
const formaPagamentoEls = document.querySelectorAll('input[name="forma-pagamento"]');

const categoriasProdutos = [
    "Bebidas",
    "Café da Manhã",
    "Porções",
    "A la Carte",
    "Doces e Petiscos",
    "Higiene e SexShop"
];
const PRODUTO_OUTRO_ID = "__outro__";

const configuracaoPadrao = {
    categoriasQuartos: {
        1: "emmanutencao", 2: "emmanutencao", 3: "simples", 4: "simples",
        5: "emmanutencao", 6: "tematica", 7: "emmanutencao", 8: "emmanutencao",
        9: "luxoluxo", 10: "luxo", 11: "luxo", 12: "simples",
        13: "simples", 14: "simples", 15: "simples", 16: "master"
    },
    precos: {
        simples: { h1: 80, h2: 30, h3: 30 },
        luxo: { h1: 110, h2: 40, h3: 45 },
        luxoluxo: { h1: 125, h2: 45, h3: 45 },
        master: { h1: 140, h2: 50, h3: 60 },
        tematica: { h1: 90, h2: 30, h3: 30 }
    },
    nomesQuartos: {
        1: "Quarto 1",
        2: "Quarto 2",
        3: "Quarto 3",
        4: "Quarto 4",
        5: "Quarto 5",
        6: "Quarto 6",
        7: "Quarto 7",
        8: "Quarto 8",
        9: "Quarto 9",
        10: "Quarto 10",
        11: "Quarto 11",
        12: "Quarto 12",
        13: "Quarto 13",
        14: "Quarto 14",
        15: "Quarto 15",
        16: "Quarto 16"
    }
};

const produtosPadrao = {
    1: { nome: "Água Mineral s/ Gás", preco: 5.0, categoria: "Bebidas" },
    2: { nome: "Refrigerante Lata", preco: 7.0, categoria: "Bebidas" },
    3: { nome: "Cerveja Heineken", preco: 12.0, categoria: "Bebidas" },
    4: { nome: "Suco Lata", preco: 10.0, categoria: "Bebidas" },
    5: { nome: "Energético", preco: 14.0, categoria: "Bebidas" },
    6: { nome: "Vinho Tinto Canção Taça", preco: 10.0, categoria: "Bebidas" },
    7: { nome: "Salgadinho Chips", preco: 12.0, categoria: "Doces e Petiscos" },
    8: { nome: "Chocolate Talento", preco: 16.0, categoria: "Doces e Petiscos" },
    9: { nome: "Amendoim", preco: 10.0, categoria: "Doces e Petiscos" },
    10: { nome: "Sanduíche Natural", preco: 18.0, categoria: "Café da Manhã" },
    11: { nome: "Batata Frita", preco: 30.0, categoria: "Porções" },
    12: { nome: "Tábua de Frios", preco: 55.0, categoria: "Porções" },
    13: { nome: "Preservativo", preco: 10.0, categoria: "Higiene e SexShop" },
    14: { nome: "Kit Beleza", preco: 10.0, categoria: "Higiene e SexShop" },
    15: { nome: "Espumante", preco: 55.0, categoria: "Bebidas" },
    16: { nome: "Hambúrguer Gourmet", preco: 35.0, categoria: "Porções" },
    17: { nome: "Pizza Brotinho", preco: 15.0, categoria: "Porções" },
    18: { nome: "Café da Manhã Simples", preco: 35.0, categoria: "Café da Manhã" },
    19: { nome: "Whisky White Horse", preco: 15.0, categoria: "Bebidas" },
    20: { nome: "Cigarro (Maço)", preco: 12.0, categoria: "Bebidas" },
    21: { nome: "Café da Manhã Completo", preco: 45.0, categoria: "Café da Manhã" },
    22: { nome: "Café Expresso pequeno", preco: 5.0, categoria: "Café da Manhã" },
    23: { nome: "Café Expresso Médio", preco: 7.0, categoria: "Café da Manhã" },
    24: { nome: "Café Coado Médio", preco: 4.0, categoria: "Café da Manhã" },
    25: { nome: "Leite", preco: 5.0, categoria: "Café da Manhã" },
    26: { nome: "Leite Achocolatado", preco: 7.0, categoria: "Café da Manhã" },
    27: { nome: "Suco de Polpa de Fruta c/ Leite", preco: 15.0, categoria: "Café da Manhã" },
    28: { nome: "Misto Quente", preco: 15.0, categoria: "Café da Manhã" },
    29: { nome: "Porção Pão de Queijo", preco: 12.0, categoria: "Café da Manhã" },
    30: { nome: "Torradas", preco: 5.0, categoria: "Café da Manhã" },
    31: { nome: "Geleia", preco: 3.0, categoria: "Café da Manhã" },
    32: { nome: "Contra Filé (300g)", preco: 40.0, categoria: "Porções" },
    33: { nome: "Filé com Fritas", preco: 65.0, categoria: "Porções" },
    34: { nome: "Frango à Passarinho", preco: 35.0, categoria: "Porções" },
    35: { nome: "Frango à Passarinho c/ Fritas", preco: 50.0, categoria: "Porções" },
    36: { nome: "Frango à Passarinho c/ Calabresa", preco: 50.0, categoria: "Porções" },
    37: { nome: "Linguiça Calabresa", preco: 25.0, categoria: "Porções" },
    38: { nome: "Linguiça Calabresa c/ Fritas", preco: 40.0, categoria: "Porções" },
    39: { nome: "Arroz, Contra Filé, Batata, Salada", preco: 80.0, categoria: "A la Carte" },
    40: { nome: "Arroz, Frango a Passarinho, Salada", preco: 55.0, categoria: "A la Carte" },
    41: { nome: "Lasanha, Salada", preco: 35.0, categoria: "A la Carte" },
    42: { nome: "Arroz", preco: 10.0, categoria: "A la Carte" },
    43: { nome: "Salada", preco: 12.0, categoria: "A la Carte" },
    44: { nome: "Bala Halls", preco: 4.0, categoria: "Doces e Petiscos" },
    45: { nome: "Chocolate Barra", preco: 13.0, categoria: "Doces e Petiscos" },
    46: { nome: "Barbeador", preco: 4.0, categoria: "Higiene e SexShop" },
    47: { nome: "Kit Higiene Dental", preco: 10.0, categoria: "Higiene e SexShop" },
    48: { nome: "Pente", preco: 3.0, categoria: "Higiene e SexShop" },
    49: { nome: "Espuma de Banho", preco: 4.0, categoria: "Higiene e SexShop" },
    50: { nome: "Sais de Banho", preco: 12.0, categoria: "Higiene e SexShop" },
    51: { nome: "Shampoo 2 em 1", preco: 3.0, categoria: "Higiene e SexShop" },
    52: { nome: "Touca de Banho", preco: 3.0, categoria: "Higiene e SexShop" },
    53: { nome: "Água Mineral c/ Gás", preco: 6.0, categoria: "Bebidas" },
    54: { nome: "Vinho Tinto Pérgola Taça", preco: 14.0, categoria: "Bebidas" },
    55: { nome: "Vinho Tinto Canção Garrafa", preco: 30.0, categoria: "Bebidas" },
    56: { nome: "Vinho Tinto Pérgola Garrafa", preco: 45.0, categoria: "Bebidas" },
    57: { nome: "Wisky Red Label", preco: 20.0, categoria: "Bebidas" },
    58: { nome: "Vodka", preco: 10.0, categoria: "Bebidas" },
    59: { nome: "Rum Bacardi", preco: 10.0, categoria: "Bebidas" },
    60: { nome: "Cerveja Antartica", preco: 8.0, categoria: "Bebidas" },
    61: { nome: "Cerveja Original", preco: 10.0, categoria: "Bebidas" },
    62: { nome: "Skol Beats", preco: 12.0, categoria: "Bebidas" },
    63: { nome: "Drink", preco: 12.0, categoria: "Bebidas" },
    64: { nome: "Cabaré", preco: 14.0, categoria: "Bebidas" },
    65: { nome: "Agua de Coco", preco: 6.0, categoria: "Bebidas" },
    66: { nome: "Gatorade", preco: 10.0, categoria: "Bebidas" },
    67: { nome: "Suco de Polpa", preco: 10.0, categoria: "Bebidas" },
    68: { nome: "Ice", preco: 8.0, categoria: "Bebidas" },
    69: { nome: "Campari", preco: 12.0, categoria: "Bebidas" },
    70: { nome: "Conhaque Dreher", preco: 10.0, categoria: "Bebidas" }
};

const estados = ["livre", "ocupado", "limpeza"];
const botoes = {};

let quartoAberto = null;
let checkoutAberto = null;
let dados = JSON.parse(localStorage.getItem(STORAGE_QUARTOS)) || {};
let produtos = carregarProdutos();
let config = carregarConfiguracao();

for (let i = 1; i <= TOTAL_QUARTOS; i += 1) {
    dados[i] = dados[i] || { estado: 0, inicio: null, consumo: [] };
}

salvarQuartos();

function carregarConfiguracao() {
    const salva = JSON.parse(localStorage.getItem(STORAGE_CONFIG)) || {};
    const nomesQuartos = {};

    for (let i = 1; i <= TOTAL_QUARTOS; i += 1) {
        nomesQuartos[i] = salva.nomesQuartos?.[i] || `Quarto ${i}`;
    }

    const categoriasQuartos = {};
    for (let i = 1; i <= TOTAL_QUARTOS; i += 1) {
        const categoriaSalva = salva.categoriasQuartos?.[i];
        categoriasQuartos[i] = categoriaSalva || configuracaoPadrao.categoriasQuartos[i];
    }

    const precos = {};
    Object.keys(configuracaoPadrao.precos).forEach((categoria) => {
        precos[categoria] = {
            ...configuracaoPadrao.precos[categoria],
            ...(salva.precos?.[categoria] || {})
        };
    });

    const normalizada = { nomesQuartos, categoriasQuartos, precos };
    localStorage.setItem(STORAGE_CONFIG, JSON.stringify(normalizada));
    return normalizada;
}

function carregarProdutos() {
    const salvos = JSON.parse(localStorage.getItem(STORAGE_PRODUTOS));
    const origem = salvos && typeof salvos === "object" ? salvos : produtosPadrao;
    const normalizados = {};

    Object.entries(origem).forEach(([id, produto]) => {
        if (!produto || !produto.nome) return;
        normalizados[String(id)] = {
            nome: produto.nome,
            preco: Number(produto.preco) || 0,
            categoria: categoriasProdutos.includes(produto.categoria) ? produto.categoria : "Bebidas"
        };
    });

    localStorage.setItem(STORAGE_PRODUTOS, JSON.stringify(normalizados));
    return normalizados;
}

function salvarQuartos() {
    localStorage.setItem(STORAGE_QUARTOS, JSON.stringify(dados));
}

function salvarProdutos() {
    localStorage.setItem(STORAGE_PRODUTOS, JSON.stringify(produtos));
}

function salvarConfiguracao() {
    localStorage.setItem(STORAGE_CONFIG, JSON.stringify(config));
}

function formatarTempo(segundos) {
    const h = String(Math.floor(segundos / 3600)).padStart(2, "0");
    const m = String(Math.floor((segundos % 3600) / 60)).padStart(2, "0");
    return `${h}:${m}`;
}

function formatarMoeda(valor) {
    return Number(valor).toFixed(2);
}

function formatarLinhaCupom(rotulo, valor) {
    return `${rotulo}: ${valor}`;
}

function obterNomeQuarto(idQuarto) {
    return config.nomesQuartos[idQuarto] || `Quarto ${idQuarto}`;
}

function obterCategoriaQuarto(idQuarto) {
    return config.categoriasQuartos[idQuarto];
}

function quartoEmManutencao(idQuarto) {
    return obterCategoriaQuarto(idQuarto) === "emmanutencao";
}

function calcularValorEstadia(segundos, categoria) {
    if (categoria === "emmanutencao") return 0;
    const tarifa = config.precos[categoria];
    const horas = Math.ceil(segundos / 3600);
    return (horas >= 1 ? tarifa.h1 : 0) + (horas >= 2 ? tarifa.h2 : 0) + (horas > 2 ? tarifa.h3 * (horas - 2) : 0);
}

function calcularTotalConsumo(consumo) {
    return (consumo || []).reduce((total, item) => total + item.precoUnitario * item.quantidade, 0);
}

function obterProximoIdProduto() {
    const ids = Object.keys(produtos).map(Number);
    return String(ids.length ? Math.max(...ids) + 1 : 1);
}

function limparFormularioProduto() {
    produtoIdEl.value = "";
    produtoCategoriaEl.value = categoriasProdutos[0];
    produtoNomeEl.value = "";
    produtoPrecoEl.value = "";
    produtoNomeEl.focus();
}

function produtoEmUso(idProduto) {
    return Object.values(dados).some((quarto) =>
        (quarto.consumo || []).some((item) => {
            const produto = produtos[idProduto];
            return produto && item.nome === produto.nome && Number(item.precoUnitario) === Number(produto.preco);
        })
    );
}

function popularCategoriasProduto() {
    produtoCategoriaEl.innerHTML = "";
    categoriasProdutos.forEach((categoria) => {
        const option = document.createElement("option");
        option.value = categoria;
        option.textContent = categoria;
        produtoCategoriaEl.appendChild(option);
    });
}

function ordenarProdutosCategoria(lista) {
    return [...lista].sort((a, b) => a[1].nome.localeCompare(b[1].nome, "pt-BR"));
}

function atualizarCamposProdutoManual() {
    const isOutro = produtoEl.value === PRODUTO_OUTRO_ID;
    produtoOutroCamposEl.classList.toggle("hidden", !isOutro);

    if (!isOutro) {
        produtoOutroDescricaoEl.value = "";
        produtoOutroValorEl.value = "";
    }
}

function popularProdutos(filtro = "") {
    const termo = filtro.trim().toLocaleLowerCase("pt-BR");
    const selecionadoAtual = produtoEl.value;
    produtoEl.innerHTML = "";

    categoriasProdutos.forEach((categoria) => {
        const grupo = document.createElement("optgroup");
        grupo.label = categoria;

        ordenarProdutosCategoria(
            Object.entries(produtos).filter(([, produto]) => {
                const mesmaCategoria = produto.categoria === categoria;
                const atendeBusca = !termo || produto.nome.toLocaleLowerCase("pt-BR").includes(termo);
                return mesmaCategoria && atendeBusca;
            })
        )
            .forEach(([key, produto]) => {
                const option = document.createElement("option");
                option.value = key;
                option.textContent = `${produto.nome} (R$ ${formatarMoeda(produto.preco)})`;
                grupo.appendChild(option);
            });

        if (grupo.children.length) {
            produtoEl.appendChild(grupo);
        }
    });

    const grupoOutros = document.createElement("optgroup");
    grupoOutros.label = "Lançamento Manual";

    const optionOutro = document.createElement("option");
    optionOutro.value = PRODUTO_OUTRO_ID;
    optionOutro.textContent = "Outros";
    grupoOutros.appendChild(optionOutro);
    produtoEl.appendChild(grupoOutros);

    const temSelecionado = produtoEl.querySelector(`option[value="${selecionadoAtual}"]`);
    if (temSelecionado) {
        produtoEl.value = selecionadoAtual;
    } else {
        const primeiraOpcao = produtoEl.querySelector("option");
        if (primeiraOpcao) produtoEl.value = primeiraOpcao.value;
    }

    atualizarCamposProdutoManual();
}

function renderizarListaProdutos() {
    listaProdutosEl.innerHTML = "";
    const entries = Object.entries(produtos);

    if (!entries.length) {
        const li = document.createElement("li");
        li.className = "produto-vazio";
        li.textContent = "Nenhum produto cadastrado.";
        listaProdutosEl.appendChild(li);
        return;
    }

    categoriasProdutos.forEach((categoria) => {
        const produtosDaCategoria = ordenarProdutosCategoria(
            entries.filter(([, produto]) => produto.categoria === categoria)
        );
        if (!produtosDaCategoria.length) return;

        const bloco = document.createElement("li");
        bloco.className = "categoria-produto-bloco";

        const titulo = document.createElement("h4");
        titulo.className = "categoria-produto-titulo";
        titulo.textContent = categoria;

        const listaInterna = document.createElement("ul");
        listaInterna.className = "lista-produtos-categoria";

        produtosDaCategoria.forEach(([id, produto]) => {
            const li = document.createElement("li");
            li.className = "produto-item";

            const info = document.createElement("div");
            info.className = "produto-info";
            info.innerHTML = `<strong>${produto.nome}</strong><span>R$ ${formatarMoeda(produto.preco)}</span>`;

            const acoes = document.createElement("div");
            acoes.className = "produto-acoes";

            const botaoEditar = document.createElement("button");
            botaoEditar.type = "button";
            botaoEditar.className = "botao-secundario";
            botaoEditar.textContent = "Editar";
            botaoEditar.addEventListener("click", () => {
                produtoIdEl.value = id;
                produtoCategoriaEl.value = produto.categoria;
                produtoNomeEl.value = produto.nome;
                produtoPrecoEl.value = formatarMoeda(produto.preco);
                produtoNomeEl.focus();
            });

            const botaoExcluir = document.createElement("button");
            botaoExcluir.type = "button";
            botaoExcluir.className = "botao-excluir";
            botaoExcluir.textContent = "Excluir";
            botaoExcluir.addEventListener("click", () => {
                if (produtoEmUso(id)) {
                    alert("Esse produto não pode ser excluído porque já está lançado em um consumo ativo.");
                    return;
                }

                const confirmar = confirm(`Deseja excluir o produto "${produto.nome}"?`);
                if (!confirmar) return;

                delete produtos[id];
                salvarProdutos();
                popularProdutos(produtoBuscaEl.value);
                renderizarListaProdutos();

                if (produtoIdEl.value === id) {
                    limparFormularioProduto();
                }
            });

            acoes.appendChild(botaoEditar);
            acoes.appendChild(botaoExcluir);
            li.append(info, acoes);
            listaInterna.appendChild(li);
        });

        bloco.append(titulo, listaInterna);
        listaProdutosEl.appendChild(bloco);
    });
}

function criarSelectCategoria(valorAtual) {
    const select = document.createElement("select");
    select.className = "quarto-categoria";

    [...Object.keys(config.precos), "emmanutencao"].forEach((categoria) => {
        const option = document.createElement("option");
        option.value = categoria;
        option.textContent = categoria === "emmanutencao" ? "EmManutenção" : categoria;
        option.selected = categoria === valorAtual;
        select.appendChild(option);
    });

    return select;
}

function redefinirQuartoParaManutencao(idQuarto) {
    dados[idQuarto].estado = 0;
    dados[idQuarto].inicio = null;
    dados[idQuarto].consumo = [];
    salvarQuartos();
}

function renderizarListaQuartosConfig() {
    listaQuartosConfigEl.innerHTML = "";

    for (let i = 1; i <= TOTAL_QUARTOS; i += 1) {
        const item = document.createElement("li");
        item.className = "config-item";

        const nomeInput = document.createElement("input");
        nomeInput.type = "text";
        nomeInput.value = obterNomeQuarto(i);
        nomeInput.className = "config-input";
        nomeInput.addEventListener("change", () => {
            config.nomesQuartos[i] = nomeInput.value.trim() || `Quarto ${i}`;
            salvarConfiguracao();
            atualizarInterface();
            if (quartoAberto === i) atualizarModal();
        });

        const categoriaSelect = criarSelectCategoria(obterCategoriaQuarto(i));
        categoriaSelect.addEventListener("change", () => {
            config.categoriasQuartos[i] = categoriaSelect.value;
            if (categoriaSelect.value === "emmanutencao") {
                redefinirQuartoParaManutencao(i);
                if (quartoAberto === i) {
                    fecharModalConsumo();
                }
            }
            salvarConfiguracao();
            atualizarInterface();
            if (quartoAberto === i) atualizarModal();
        });

        const titulo = document.createElement("span");
        titulo.className = "config-label";
        titulo.textContent = `Quarto ${i}`;

        const grupo = document.createElement("div");
        grupo.className = "config-fields";
        grupo.append(nomeInput, categoriaSelect);

        item.append(titulo, grupo);
        listaQuartosConfigEl.appendChild(item);
    }
}

function renderizarTarifas() {
    listaTarifasEl.innerHTML = "";

    Object.entries(config.precos).forEach(([categoria, tarifa]) => {
        const card = document.createElement("div");
        card.className = "tarifa-card";
        card.innerHTML = `
            <h4>${categoria}</h4>
            <div class="tarifa-grid">
                <label>1ª hora<input type="number" min="0" step="0.01" data-categoria="${categoria}" data-campo="h1" value="${formatarMoeda(tarifa.h1)}"></label>
                <label>2ª hora<input type="number" min="0" step="0.01" data-categoria="${categoria}" data-campo="h2" value="${formatarMoeda(tarifa.h2)}"></label>
                <label>Hora extra<input type="number" min="0" step="0.01" data-categoria="${categoria}" data-campo="h3" value="${formatarMoeda(tarifa.h3)}"></label>
            </div>
        `;

        listaTarifasEl.appendChild(card);
    });
}

function abrirModalConsumo(idQuarto) {
    quartoAberto = idQuarto;
    produtoBuscaEl.value = "";
    popularProdutos();
    modalConsumo.classList.remove("hidden");
    atualizarModal();
}

function fecharModalConsumo() {
    modalConsumo.classList.add("hidden");
    quartoAberto = null;
}

function abrirModalProdutos() {
    renderizarListaProdutos();
    modalProdutos.classList.remove("hidden");
}

function fecharModalProdutos() {
    modalProdutos.classList.add("hidden");
    limparFormularioProduto();
}

function abrirModalQuartos() {
    renderizarListaQuartosConfig();
    renderizarTarifas();
    modalQuartos.classList.remove("hidden");
}

function fecharModalQuartos() {
    modalQuartos.classList.add("hidden");
}

function atualizarModal() {
    if (quartoAberto === null) return;

    const info = dados[quartoAberto];
    const tempoSegundos = info.inicio ? Math.floor((Date.now() - info.inicio) / 1000) : 0;
    const categoria = obterCategoriaQuarto(quartoAberto);
    const tarifa = calcularValorEstadia(tempoSegundos, categoria);
    const totalConsumo = calcularTotalConsumo(info.consumo);

    modalTitle.innerText = `Consumo | ${obterNomeQuarto(quartoAberto)}`;
    modalTempoEl.innerText = quartoEmManutencao(quartoAberto)
        ? "Quarto em manutenção"
        : `Tempo ocupado: ${formatarTempo(tempoSegundos)}`;
    modalTarifaEl.innerText = quartoEmManutencao(quartoAberto)
        ? "Tarifa indisponível durante manutenção"
        : `Tarifa padrão: R$ ${formatarMoeda(tarifa)}`;

    listaConsumoEl.innerHTML = "";

    (info.consumo || []).forEach((item, index) => {
        const li = document.createElement("li");
        li.innerText = `${item.quantidade} x ${item.nome} (R$ ${formatarMoeda(item.precoUnitario)}) = R$ ${formatarMoeda(item.precoUnitario * item.quantidade)}`;

        const botaoRemover = document.createElement("button");
        botaoRemover.type = "button";
        botaoRemover.innerText = "Remover";
        botaoRemover.onclick = () => {
            info.consumo.splice(index, 1);
            salvarQuartos();
            atualizarModal();
            atualizarInterface();
        };

        li.appendChild(botaoRemover);
        listaConsumoEl.appendChild(li);
    });

    totalConsumoEl.innerText = formatarMoeda(totalConsumo);
    totalQuartoEl.innerText = formatarMoeda(tarifa);
    totalGeralEl.innerText = formatarMoeda(tarifa + totalConsumo);
}

function imprimirNotaFiscal(notaFiscal, numeroQuarto) {
    const novaJanela = window.open("", "_blank");
    if (!novaJanela) return;

    novaJanela.document.write(`
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <title>Comprovante ${numeroQuarto}</title>
            <style>
                @page {
                    size: 80mm auto;
                    margin: 4mm;
                }
                body {
                    margin: 0;
                    padding: 0;
                    background: #ffffff;
                    color: #000000;
                    font-family: "Courier New", Courier, monospace;
                }
                .nota {
                    width: 72mm;
                    margin: 0 auto;
                    padding: 6mm 3mm;
                    background: #ffffff;
                }
                h1 {
                    margin: 0;
                    text-align: center;
                    font-size: 18px;
                    font-weight: 700;
                    letter-spacing: 0.04em;
                    text-transform: uppercase;
                }
                .subtitulo {
                    margin-top: 4px;
                    text-align: center;
                    font-size: 11px;
                }
                .linha {
                    margin: 8px 0;
                    border-top: 1px dashed #000;
                }
                .bloco {
                    font-size: 12px;
                    line-height: 1.5;
                }
                .row {
                    display: flex;
                    justify-content: space-between;
                    gap: 10px;
                    margin: 2px 0;
                    font-size: 12px;
                }
                .row strong {
                    font-size: 13px;
                }
                .center {
                    text-align: center;
                }
                .footer {
                    margin-top: 10px;
                    font-size: 11px;
                    text-align: center;
                }
                .prewrap {
                    white-space: pre-wrap;
                    word-break: break-word;
                }
                @media print {
                    body {
                        background: #fff;
                    }
                    .nota {
                        width: 72mm;
                        padding: 0;
                    }
                }
            </style>
        </head>
        <body>
            <div class="nota">
                <h1>Comprovante</h1>
                <div class="subtitulo">Mirante Motel</div>
                <div class="linha"></div>
                <div class="bloco prewrap">${notaFiscal}</div>
                <div class="linha"></div>
                <div class="footer">Impresso em ${new Date().toLocaleString("pt-BR")}</div>
                <div class="footer">Obrigado pela preferencia</div>
            </div>
        </body>
        </html>
    `);

    novaJanela.document.close();
    novaJanela.print();
}

function obterFormaPagamentoSelecionada() {
    const selecionado = [...formaPagamentoEls].find((input) => input.checked);
    return selecionado ? selecionado.value : "cartao";
}

function calcularResumoCheckout(idQuarto, formaPagamento = "cartao") {
    const info = dados[idQuarto];
    const tempoSegundos = info.inicio ? Math.floor((Date.now() - info.inicio) / 1000) : 0;
    const estadia = calcularValorEstadia(tempoSegundos, obterCategoriaQuarto(idQuarto));
    const consumo = calcularTotalConsumo(info.consumo);
    const desconto = formaPagamento === "dinheiro" || formaPagamento === "pix" ? estadia * 0.05 : 0;
    const total = estadia + consumo - desconto;

    return { tempoSegundos, estadia, consumo, desconto, total, formaPagamento };
}

function atualizarModalCheckout() {
    if (checkoutAberto === null) return;

    const formaPagamento = obterFormaPagamentoSelecionada();
    const resumo = calcularResumoCheckout(checkoutAberto, formaPagamento);

    checkoutQuartoEl.innerText = obterNomeQuarto(checkoutAberto);
    checkoutResumoEl.innerText = `Forma de pagamento: ${formaPagamento === "dinheiro" ? "Dinheiro" : formaPagamento === "pix" ? "Pix" : "Cartão"}`;
    checkoutEstadiaEl.innerText = formatarMoeda(resumo.estadia);
    checkoutConsumoEl.innerText = formatarMoeda(resumo.consumo);
    checkoutDescontoEl.innerText = formatarMoeda(resumo.desconto);
    checkoutTotalEl.innerText = formatarMoeda(resumo.total);
}

function abrirModalCheckout() {
    if (quartoAberto === null) return;
    checkoutAberto = quartoAberto;

    formaPagamentoEls.forEach((input) => {
        input.checked = input.value === "cartao";
    });

    atualizarModalCheckout();
    modalCheckout.classList.remove("hidden");
}

function fecharModalCheckout() {
    modalCheckout.classList.add("hidden");
    checkoutAberto = null;
}

botaoAdicionar.addEventListener("click", () => {
    if (quartoAberto === null) return;
    if (quartoEmManutencao(quartoAberto)) return;

    const produtoSelecionado = produtoEl.value;
    const quantidade = Number(quantidadeEl.value) || 0;

    if (quantidade <= 0) {
        alert("Digite uma quantidade válida (1 ou mais).");
        return;
    }

    let produto = produtos[produtoSelecionado];

    if (produtoSelecionado === PRODUTO_OUTRO_ID) {
        const descricao = produtoOutroDescricaoEl.value.trim();
        const valorManual = Number(produtoOutroValorEl.value);

        if (!descricao) {
            alert("Digite a descrição do item em Outros.");
            return;
        }

        if (Number.isNaN(valorManual) || valorManual <= 0) {
            alert("Digite um valor válido para o item manual.");
            return;
        }

        produto = {
            nome: descricao,
            preco: valorManual
        };
    } else if (!produto) {
        alert("Produto inválido.");
        return;
    }

    dados[quartoAberto].consumo.push({
        nome: produto.nome,
        quantidade,
        precoUnitario: produto.preco
    });

    salvarQuartos();
    atualizarModal();
    atualizarInterface();
    produtoBuscaEl.value = "";
    popularProdutos();
    quantidadeEl.value = "1";
});

botaoCheckout.addEventListener("click", () => {
    if (quartoAberto === null) return;
    if (quartoEmManutencao(quartoAberto)) return;
    abrirModalCheckout();
});

formProduto.addEventListener("submit", (event) => {
    event.preventDefault();

    const categoria = produtoCategoriaEl.value;
    const nome = produtoNomeEl.value.trim();
    const preco = Number(produtoPrecoEl.value);

    if (!categoriasProdutos.includes(categoria)) {
        alert("Selecione uma categoria válida.");
        return;
    }

    if (!nome) {
        alert("Digite o nome do produto.");
        return;
    }

    if (Number.isNaN(preco) || preco < 0) {
        alert("Digite um preço válido.");
        return;
    }

    const id = produtoIdEl.value || obterProximoIdProduto();
    produtos[id] = { nome, preco, categoria };

    salvarProdutos();
    popularProdutos();
    renderizarListaProdutos();
    limparFormularioProduto();
});

formTarifas.addEventListener("submit", (event) => {
    event.preventDefault();

    const inputs = listaTarifasEl.querySelectorAll("input");

    for (const input of inputs) {
        const valor = Number(input.value);
        if (Number.isNaN(valor) || valor < 0) {
            alert("Preencha todas as tarifas com valores válidos.");
            return;
        }
    }

    inputs.forEach((input) => {
        const { categoria, campo } = input.dataset;
        config.precos[categoria][campo] = Number(input.value);
    });

    salvarConfiguracao();
    atualizarInterface();
    atualizarModal();
    alert("Tarifas atualizadas com sucesso.");
});

botaoLimparProduto.addEventListener("click", limparFormularioProduto);
botaoFecharProdutos.addEventListener("click", fecharModalProdutos);
botaoFecharQuartos.addEventListener("click", fecharModalQuartos);
botaoProdutos.addEventListener("click", abrirModalProdutos);
botaoQuartos.addEventListener("click", abrirModalQuartos);
botaoFechar.addEventListener("click", fecharModalConsumo);
botaoCancelarCheckout.addEventListener("click", fecharModalCheckout);
produtoEl.addEventListener("change", atualizarCamposProdutoManual);
produtoBuscaEl.addEventListener("input", () => {
    popularProdutos(produtoBuscaEl.value);
});
formaPagamentoEls.forEach((input) => {
    input.addEventListener("change", atualizarModalCheckout);
});
botaoConfirmarCheckout.addEventListener("click", () => {
    if (checkoutAberto === null) return;

    const info = dados[checkoutAberto];
    const resumo = calcularResumoCheckout(checkoutAberto, obterFormaPagamentoSelecionada());

    const notaFiscal = [
        formatarLinhaCupom("Quarto", obterNomeQuarto(checkoutAberto)),
        formatarLinhaCupom("Tempo", formatarTempo(resumo.tempoSegundos)),
        formatarLinhaCupom("Pagamento", resumo.formaPagamento === "dinheiro" ? "Dinheiro" : resumo.formaPagamento === "pix" ? "Pix" : "Cartão"),
        "--------------------------------",
        formatarLinhaCupom("Estadia", `R$ ${formatarMoeda(resumo.estadia)}`),
        formatarLinhaCupom("Consumo", `R$ ${formatarMoeda(resumo.consumo)}`),
        formatarLinhaCupom("Desconto", `R$ ${formatarMoeda(resumo.desconto)}`),
        "--------------------------------",
        formatarLinhaCupom("TOTAL", `R$ ${formatarMoeda(resumo.total)}`)
    ].join("\n");

    imprimirNotaFiscal(notaFiscal, checkoutAberto);

    info.estado = 2;
    info.inicio = null;
    info.consumo = [];

    salvarQuartos();
    fecharModalCheckout();
    fecharModalConsumo();
    atualizarInterface();
});

function atualizarInterface() {
    for (let i = 1; i <= TOTAL_QUARTOS; i += 1) {
        const info = dados[i];
        const btn = botoes[i];

        if (!info || !btn) continue;

        if (quartoEmManutencao(i)) {
            btn.className = "quarto manutencao";
            btn.innerText = `${obterNomeQuarto(i)}\nEM MANUTENÇÃO`;
            continue;
        }

        btn.className = `quarto ${estados[info.estado]}`;

        let display = `${obterNomeQuarto(i)}\n${estados[info.estado].toUpperCase()}\n`;

        if (info.estado === 1 && info.inicio) {
            const decorrido = Math.floor((Date.now() - info.inicio) / 1000);
            const totalC = calcularTotalConsumo(info.consumo);
            display += formatarTempo(decorrido);
            display += `\nConsumo: R$ ${formatarMoeda(totalC)}`;
        }

        btn.innerText = display;
    }
}

for (let i = 1; i <= TOTAL_QUARTOS; i += 1) {
    const btn = document.createElement("button");
    btn.classList.add("quarto");
    botoes[i] = btn;

    btn.addEventListener("click", () => {
        const info = dados[i];
        if (quartoEmManutencao(i)) return;

        if (info.estado === 0) {
            info.estado = 1;
            info.inicio = Date.now();
            info.consumo = [];
            salvarQuartos();
        } else if (info.estado === 1) {
            abrirModalConsumo(i);
        } else {
            info.estado = 0;
            info.inicio = null;
            salvarQuartos();
        }

        atualizarInterface();
    });

    grade.appendChild(btn);
}

popularCategoriasProduto();
popularProdutos();
renderizarListaProdutos();
atualizarInterface();
limparFormularioProduto();

setInterval(() => {
    atualizarInterface();
    atualizarModal();
}, 1000);
