<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lyka Calçados – Calçados e Acessórios</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="Css/style.css">
</head>
<body>

  <!-- CABEÇALHO -->
  <header class="cabecalho">
    <a class="cabecalho__marca" href="#inicio">
      <img src="img/logo_lyka.jpeg" alt="Logo Lyka Calçados e Acessórios">
      <span>Lyka Calçados</span>
    </a>
    <nav class="menu" aria-label="Principal">
      <a href="#produtos">Produtos</a>
      <a href="#sobre">Sobre nós</a>
      <a href="#marcas">Marcas</a>
      <a href="#contato">Contato</a>
    </nav>
    <a class="botao botao--azul" href="#contato">Fale conosco</a>
  </header>

  <main>

    <!-- 1. APRESENTAÇÃO DA LOJA -->
    <section id="inicio" class="apresentacao">
      <img class="apresentacao__logo" src="img/logo-lyka.jpg" alt="Logo Lyka Calçados e Acessórios">
      <h1>Lyka Calçados</h1>
      <p>Calçados e Acessórios</p>
    </section>

    <!-- 2. PRODUTOS -->
    <section id="produtos" class="secao produtos">
      <h2 class="titulo-secao">Nossos produtos</h2>

      <div class="carrossel">
        <button class="seta seta--clara" id="produtos-anterior" type="button" aria-label="Produtos anteriores">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>
        </button>

        <!-- Os cartões são criados pelo script.js -->
        <div class="carrossel__lista" id="lista-produtos"></div>

        <button class="seta seta--azul" id="produtos-proximo" type="button" aria-label="Próximos produtos">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
        </button>
      </div>

      <!-- Troque o href pelo link que você quiser -->
      <a class="botao botao--azul produtos__botao" href="#">Ver produtos</a>
    </section>

    <!-- 3. SOBRE NÓS -->
    <section id="sobre" class="secao sobre">
      <h2 class="titulo-secao">Sobre nós</h2>
      <p>A Lyka Calçados foi fundada em 2014 e, desde então, vem construindo sua trajetória com calçados e acessórios. Hoje, a loja atende seus clientes por meio dos marketplaces Mercado Livre e Shopee.</p>
    </section>

    <!-- 4. MARCAS -->
    <section id="marcas" class="secao marcas">
      <h2 class="titulo-secao">Marcas que trabalhamos</h2>

      <div class="carrossel">
        <button class="seta seta--clara" id="marcas-anterior" type="button" aria-label="Marca anterior">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>
        </button>

        <div class="marcas__palco" id="palco-marcas">
          <div class="marca-card" data-foto data-legenda="Moleca"><img src="img/marcas/moleca.png" alt="Moleca"></div>
          <div class="marca-card" data-foto data-legenda="Logo da marca"><img src="img/marcas/marca-2.png" alt="Marca 2"></div>
          <div class="marca-card" data-foto data-legenda="Logo da marca"><img src="img/marcas/marca-3.png" alt="Marca 3"></div>
          <div class="marca-card" data-foto data-legenda="Logo da marca"><img src="img/marcas/marca-4.png" alt="Marca 4"></div>
          <div class="marca-card" data-foto data-legenda="Logo da marca"><img src="img/marcas/marca-5.png" alt="Marca 5"></div>
        </div>

        <button class="seta seta--azul" id="marcas-proximo" type="button" aria-label="Próxima marca">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
        </button>
      </div>
    </section>

  </main>

  <!-- 5. RODAPÉ -->
  <footer id="contato" class="rodape">
    <div class="rodape__colunas">
      <div class="rodape__coluna rodape__coluna--marca">
        <div class="rodape__logo">
          <img src="img/logo-lyka.jpg" alt="Logo Lyka Calçados e Acessórios">
          <span>Lyka Calçados</span>
        </div>
        <p>Calçados e Acessórios<br>Atendimento pelo Mercado Livre e Shopee<br>[E-MAIL OU WHATSAPP DA LOJA]</p>
      </div>

      <div class="rodape__coluna">
        <h3>Navegue</h3>
        <a href="#produtos">Produtos</a>
        <a href="#sobre">Sobre nós</a>
        <a href="#marcas">Marcas</a>
      </div>

      <div class="rodape__coluna">
        <h3>Compre</h3>
        <a href="#">Mercado Livre</a>
        <a href="#">Shopee</a>
      </div>

      <div class="rodape__coluna">
        <h3>Redes sociais</h3>
        <a href="#">Instagram</a>
        <a href="#">Facebook</a>
        <a href="#">WhatsApp</a>
      </div>
    </div>
    <p class="rodape__copy">© 2026 Lyka Calçados. Todos os direitos reservados.</p>
  </footer>

  <!-- MODAL DO PRODUTO (preenchido pelo script.js) -->
  <dialog id="modal-produto" class="modal" aria-labelledby="modal-nome">
    <div class="modal__conteudo">
      <button class="modal__fechar" id="modal-fechar" type="button" aria-label="Fechar">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>

      <div class="foto modal__foto" id="modal-foto" data-foto>
        <img id="modal-imagem" src="" alt="">
      </div>

      <div class="modal__info">
        <div class="modal__titulo">
          <h2 id="modal-nome"></h2>
          <p class="modal__preco" id="modal-preco"></p>
        </div>

        <div>
          <p class="rotulo" id="modal-cor-texto"></p>
          <div class="cores" id="modal-cores"></div>
        </div>

        <div>
          <p class="rotulo" id="modal-tamanho-texto"></p>
          <div class="tamanhos" id="modal-tamanhos"></div>
        </div>

        <div class="modal__botoes">
          <a class="botao botao--ml" id="botao-ml" href="#">
            <img class="botao__logo" data-opcional src="img/logo-mercado-livre.png" alt="">
            Ver no Mercado Livre
          </a>
          <a class="botao botao--shopee" id="botao-shopee" href="#">
            <img class="botao__logo" data-opcional src="img/logo-shopee.png" alt="">
            Ver na Shopee
          </a>
        </div>
      </div>
    </div>
  </dialog>

  <script src="js/index.js"></script>
</body>
</html>
