'use strict';

/* =========================================================
   DADOS DOS PRODUTOS
   Troque pelos seus produtos reais (ou, depois, carregue do
   PHP/MySQL com fetch). Cada cor tem a sua própria imagem:
   é isso que faz a foto mudar quando o cliente escolhe a cor.
   ========================================================= */
const TAMANHOS_EXEMPLO = [34, 35, 36, 37, 38, 39];

function criarProdutoExemplo(n) {
  return {
    id: n,
    nome: 'Nome do modelo ' + n,
    preco: 'R$ 0,00',
    tamanhos: TAMANHOS_EXEMPLO,
    linkMercadoLivre: '#', // coloque o link do anúncio
    linkShopee: '#',       // coloque o link do anúncio
    cores: [
      { nome: 'Rosa',  hex: '#F06DAE', fundo: '#FFD6EA', imagem: 'img/produtos/modelo' + n + '-rosa.jpg' },
      { nome: 'Azul',  hex: '#2540A8', fundo: '#D6E3FF', imagem: 'img/produtos/modelo' + n + '-azul.jpg' },
      { nome: 'Preto', hex: '#1E2340', fundo: '#D9DBE6', imagem: 'img/produtos/modelo' + n + '-preto.jpg' }
    ]
  };
}

const produtos = [1, 2, 3, 4, 5, 6].map(criarProdutoExemplo);

/* =========================================================
   ESTADO E ATALHOS
   ========================================================= */
const estado = {
  inicioProdutos: 0, // primeiro produto visível no carrossel
  produto: null,     // produto aberto no modal
  cor: 0,            // índice da cor escolhida
  tamanho: null,     // tamanho escolhido
  marca: 0           // marca que está no centro
};

const $ = (id) => document.getElementById(id);

function criar(tag, classe, texto) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texto !== undefined) e.textContent = texto;
  return e;
}

/* =========================================================
   IMAGENS QUE NÃO CARREGAM
   Se a imagem não existir, mostra a cor de fundo com a legenda
   (e esconde as logos opcionais dos botões).
   ========================================================= */
function marcarFalha(img) {
  const caixa = img.closest('[data-foto]');
  if (caixa) caixa.classList.add('sem-imagem');
  if (img.hasAttribute('data-opcional')) img.hidden = true;
}

// 'error' não "sobe" no DOM, por isso o true (fase de captura)
document.addEventListener('error', (e) => {
  if (e.target instanceof HTMLImageElement) marcarFalha(e.target);
}, true);

// imagens que já falharam antes do script rodar
window.addEventListener('load', () => {
  document.querySelectorAll('img').forEach((img) => {
    if (img.complete && img.naturalWidth === 0) marcarFalha(img);
  });
});

/* =========================================================
   CARROSSEL DE PRODUTOS
   ========================================================= */
function quantidadeVisivel() {
  const largura = window.innerWidth;
  if (largura >= 1100) return 4;
  if (largura >= 800) return 3;
  if (largura >= 520) return 2;
  return 1;
}

function criarCartao(produto) {
  const cor = produto.cores[0];

  const botao = criar('button', 'cartao');
  botao.type = 'button';

  const foto = criar('div', 'foto');
  foto.dataset.foto = '';
  foto.dataset.legenda = 'Foto do produto';
  foto.style.setProperty('--fundo', cor.fundo);

  const img = criar('img');
  img.src = cor.imagem;
  img.alt = produto.nome;
  img.loading = 'lazy';
  foto.appendChild(img);

  botao.append(
    foto,
    criar('span', 'cartao__nome', produto.nome),
    criar('span', 'cartao__preco', produto.preco)
  );
  botao.addEventListener('click', () => abrirModal(produto));
  return botao;
}

function renderizarProdutos() {
  const lista = $('lista-produtos');
  lista.replaceChildren();
  const total = produtos.length;
  const qtd = Math.min(quantidadeVisivel(), total);

  for (let i = 0; i < qtd; i++) {
    // o "%" faz o carrossel dar a volta (depois do último vem o primeiro)
    lista.appendChild(criarCartao(produtos[(estado.inicioProdutos + i) % total]));
  }
}

$('produtos-anterior').addEventListener('click', () => {
  estado.inicioProdutos = (estado.inicioProdutos - 1 + produtos.length) % produtos.length;
  renderizarProdutos();
});

$('produtos-proximo').addEventListener('click', () => {
  estado.inicioProdutos = (estado.inicioProdutos + 1) % produtos.length;
  renderizarProdutos();
});

// recalcula quantos cartões cabem quando a janela muda de tamanho
let timerResize;
window.addEventListener('resize', () => {
  clearTimeout(timerResize);
  timerResize = setTimeout(renderizarProdutos, 150);
});

/* =========================================================
   MODAL DO PRODUTO (usa o elemento <dialog>)
   O <dialog> já cuida da camada por cima da página, do
   foco do teclado e de fechar com a tecla Esc.
   ========================================================= */
const modal = $('modal-produto');

function definirLink(elemento, url) {
  elemento.href = url;
  if (url === '#') elemento.removeAttribute('target');
  else { elemento.target = '_blank'; elemento.rel = 'noopener'; }
}

function atualizarFoto() {
  const cor = estado.produto.cores[estado.cor];
  const foto = $('modal-foto');
  const img = $('modal-imagem');

  foto.classList.remove('sem-imagem');
  foto.style.setProperty('--fundo', cor.fundo);
  foto.dataset.legenda = 'Foto do produto na cor ' + cor.nome;
  img.src = cor.imagem; // troca a imagem principal pela da cor escolhida
  img.alt = estado.produto.nome + ' na cor ' + cor.nome;
}

function atualizarRotulos() {
  $('modal-cor-texto').textContent = 'Cor: ' + estado.produto.cores[estado.cor].nome;
  $('modal-tamanho-texto').textContent = estado.tamanho ? 'Tamanho: ' + estado.tamanho : 'Tamanho';
}

function selecionarCor(indice) {
  estado.cor = indice;
  [...$('modal-cores').children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === indice)));
  atualizarFoto();
  atualizarRotulos();
}

function selecionarTamanho(tamanho) {
  estado.tamanho = tamanho;
  [...$('modal-tamanhos').children].forEach((b) => {
    b.setAttribute('aria-pressed', String(Number(b.textContent) === tamanho));
  });
  atualizarRotulos();
}

function abrirModal(produto) {
  estado.produto = produto;
  estado.cor = 0;
  estado.tamanho = null;

  $('modal-nome').textContent = produto.nome;
  $('modal-preco').textContent = produto.preco;

  const cores = $('modal-cores');
  cores.replaceChildren();
  produto.cores.forEach((cor, i) => {
    const b = criar('button', 'cor');
    b.type = 'button';
    b.style.setProperty('--cor', cor.hex);
    b.setAttribute('aria-label', cor.nome);
    b.setAttribute('aria-pressed', String(i === 0));
    b.addEventListener('click', () => selecionarCor(i));
    cores.appendChild(b);
  });

  const tamanhos = $('modal-tamanhos');
  tamanhos.replaceChildren();
  produto.tamanhos.forEach((t) => {
    const b = criar('button', 'tamanho', String(t));
    b.type = 'button';
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => selecionarTamanho(t));
    tamanhos.appendChild(b);
  });

  definirLink($('botao-ml'), produto.linkMercadoLivre);
  definirLink($('botao-shopee'), produto.linkShopee);

  atualizarFoto();
  atualizarRotulos();
  modal.showModal();
}

$('modal-fechar').addEventListener('click', () => modal.close());

// clicar fora do conteúdo (no fundo escuro) também fecha
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.close();
});

/* =========================================================
   CARROSSEL DE MARCAS (3 visíveis: centro na frente)
   Cada card recebe data-pos: 0 = centro, -1 e 1 = laterais,
   -2 e 2 = escondidos. O visual de cada posição está no CSS.
   ========================================================= */
const cartoesMarca = [...document.querySelectorAll('#palco-marcas .marca-card')];

function posicionarMarcas() {
  const total = cartoesMarca.length;
  cartoesMarca.forEach((card, i) => {
    let d = (((i - estado.marca) % total) + total) % total; // distância até o centro
    if (d > total / 2) d -= total;                          // 4 vira -1, 3 vira -2...
    card.dataset.pos = d;
  });
}

$('marcas-anterior').addEventListener('click', () => {
  estado.marca = (estado.marca - 1 + cartoesMarca.length) % cartoesMarca.length;
  posicionarMarcas();
});

$('marcas-proximo').addEventListener('click', () => {
  estado.marca = (estado.marca + 1) % cartoesMarca.length;
  posicionarMarcas();
});

/* =========================================================
   INÍCIO
   ========================================================= */
renderizarProdutos();
posicionarMarcas();