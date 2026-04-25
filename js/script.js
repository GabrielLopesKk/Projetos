let produtos = [
  {
    nome: "Camiseta",
    preco: 80,
    img: "img/camiseta.jpg",
    imagens: ["img/camiseta.jpg","img/camiseta2.jpg",],
    desc: "Camiseta básica premium, leve e confortável.",
    avaliacao: 4.5,
    specs: ["Algodão", "Respirável", "Uso diário"]
  },

  {
    nome: "Tênis",
    preco: 200,
    img: "img/tenis.jpg",
    imagens: ["img/tenis.jpg","img/tenis2.jpg","img/tenis3.jpg"],
    desc: "Tênis moderno com amortecimento e estilo urbano.",
    avaliacao: 5,
    specs: ["Amortecimento", "Leve", "Academia"]
  },

  {
    nome: "Boné",
    preco: 40,
    img: "img/bone.jpg",
    imagens: ["img/bone.jpg","img/bone2.jpg"],
    desc: "Boné ajustável com design minimalista.",
    avaliacao: 4,
    specs: ["Ajustável", "Proteção solar"]
  },

  {
    nome: "Moletom",
    preco: 120,
    img: "img/moletom.jpg",
    imagens: ["img/moletom.jpg","img/moletom2.jpg"],
    desc: "Moletom quente estilo streetwear.",
    avaliacao: 4.6,
    specs: ["Térmico", "Confortável", "Inverno"]
  },

  {
    nome: "Calça",
    preco: 90,
    img: "img/calca.jpg",
    imagens: ["img/calca.jpg","img/calca2.jpg"],
    desc: "Calça versátil com ótimo caimento.",
    avaliacao: 4.3,
    specs: ["Casual", "Conforto", "Dia a dia"]
  },

  {
    nome: "Sapato Social",
    preco: 180,
    img: "img/sapato.jpg",
    imagens: ["img/sapato.jpg","img/sapato2.jpg"],
    desc: "Sapato elegante para ocasiões formais.",
    avaliacao: 4.7,
    specs: ["Couro", "Elegante", "Eventos"]
  },

  {
    nome: "Chinelo",
    preco: 30,
    img: "img/chinelo.jpg",
    imagens: ["img/chinelo.jpg","img/chinelo2.jpg"],
    desc: "Chinelo leve para conforto diário.",
    avaliacao: 4.2,
    specs: ["Leve", "Casual", "Verão"]
  },

  {
    nome: "Bermuda",
    preco: 60,
    img: "img/bermuda.jpg",
    imagens: ["img/bermuda.jpg","img/bermuda2.jpg"],
    desc: "Bermuda fresca para dias quentes.",
    avaliacao: 4.1,
    specs: ["Leve", "Verão", "Casual"]
  },

  {
    nome: "Bota",
    preco: 150,
    img: "img/bota.jpg",
    imagens: ["img/bota.jpg","img/bota2.jpg"],
    desc: "Bota resistente com estilo forte.",
    avaliacao: 4.6,
    specs: ["Resistente", "Frio", "Durável"]
  },

  {
    nome: "Blusa",
    preco: 70,
    img: "img/blusa.jpg",
    imagens: ["img/blusa.jpg","img/blusa2.jpg"],
    desc: "Blusa confortável para uso diário.",
    avaliacao: 4.2,
    specs: ["Conforto", "Casual"]
  },

  {
    nome: "Jaqueta",
    preco: 200,
    img: "img/jaqueta.jpg",
    imagens: ["img/jaqueta.jpg","img/jaqueta2.jpg"],
    desc: "Jaqueta premium com isolamento térmico.",
    avaliacao: 4.8,
    specs: ["Térmica", "Resistente", "Inverno"]
  },

  {
    nome: "Relógio",
    preco: 250,
    img: "img/relogio.jpg",
    imagens: ["img/relogio.jpg","img/relogio2.jpg"],
    desc: "Relógio elegante e sofisticado.",
    avaliacao: 4.9,
    specs: ["Luxo", "Precisão", "Estilo"]
  },

  {
    nome: "Manguito",
    preco: 35,
    img: "img/manguito.jpg",
    imagens: ["img/manguito.jpg","img/manguito2.jpg"],
    desc: "Manguito esportivo para proteção solar.",
    avaliacao: 4.3,
    specs: ["Esportivo", "UV", "Conforto"]
  },

  {
    nome: "Calção",
    preco: 55,
    img: "img/calcao.jpg",
    imagens: ["img/calcao.jpg","img/calcao2.jpg"],
    desc: "Calção ideal para esportes.",
    avaliacao: 4.2,
    specs: ["Leve", "Treino"]
  },

  {
    nome: "Regata",
    preco: 45,
    img: "img/regata.jpg",
    imagens: ["img/regata.jpg","img/regata2.jpg"],
    desc: "Regata leve e respirável.",
    avaliacao: 4.4,
    specs: ["Treino", "Verão"]
  },

  {
    nome: "Pantufa",
    preco: 50,
    img: "img/pantufa.jpg",
    imagens: ["img/pantufa.jpg","img/pantufa2.jpg"],
    desc: "Pantufa macia para conforto em casa.",
    avaliacao: 4.7,
    specs: ["Conforto", "Inverno"]
  },

  {
    nome: "Meias",
    preco: 20,
    img: "img/meias.jpg",
    imagens: ["img/meias.jpg","img/meias2.jpg"],
    desc: "Meias confortáveis para uso diário.",
    avaliacao: 4.1,
    specs: ["Conforto", "Dia a dia"]
  },

  {
    nome: "Touca",
    preco: 25,
    img: "img/touca.jpg",
    imagens: ["img/touca.jpg","img/touca2.jpg"],
    desc: "Touca estilosa para dias frios.",
    avaliacao: 4.3,
    specs: ["Frio", "Conforto"]
  },

  {
    nome: "Luvas",
    preco: 40,
    img: "img/luvas.jpg",
    imagens: ["img/luvas.jpg","img/luvas2.jpg"],
    desc: "Luvas resistentes para proteção.",
    avaliacao: 4.4,
    specs: ["Frio", "Proteção"]
  },

  {
    nome: "Cinta",
    preco: 60,
    img: "img/cinta.jpg",
    imagens: ["img/cinta.jpg","img/cinta2.jpg"],
    desc: "Cinta de suporte para treinos.",
    avaliacao: 4.2,
    specs: ["Suporte", "Treino"]
  }
];

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function salvar(){
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  atualizarCarrinho();
}
// RENDER
function render(lista = produtos) {
  let area = document.getElementById("produtos");
  area.innerHTML = "";

  lista.forEach(p => {
    area.innerHTML += `
      <div class="card">
        <img src="${p.img}">
        <div class="info">
          <h3>${p.nome}</h3>
          <p class="preco">R$ ${p.preco}</p>
          <button onclick="verProduto('${p.nome}')">Ver Produto</button>
        </div>
      </div>
    `;
  });
}

// ADD
function add(nome){
  let item = carrinho.find(p => p.nome === nome);

  if(item){
    item.qtd += 1;
  } else {
    let produto = produtos.find(p => p.nome === nome);
    carrinho.push({...produto, qtd: 1});
  }

  salvar();
}

// UPDATE
function atualizar(){
  let lista = document.getElementById("lista");
  let total = 0;

  lista.innerHTML = "";

  carrinho.forEach((p,i)=>{
    let subtotal = p.preco * p.qtd;
    total += subtotal;

    lista.innerHTML += `
      <li class="item-carrinho">
        
        <img src="${p.img}" class="img-carrinho">

        <div class="info-carrinho">
          <strong>${p.nome}</strong>
          <span>Qtd: ${p.qtd}</span>
          <span>R$ ${p.preco}</span>
          <span class="subtotal">Subtotal: R$ ${subtotal}</span>

          <div class="botoes">
            <button onclick="mais(${i})">+</button>
            <button onclick="menos(${i})">-</button>
          </div>
        </div>

      </li>
    `;
  });

  document.getElementById("total").innerText = total;
  document.getElementById("contador").innerText = carrinho.length;
}

function mais(i){
  carrinho[i].qtd++;
  salvar();
}

function menos(i){
  carrinho[i].qtd--;

  if(carrinho[i].qtd <= 0){
    carrinho.splice(i, 1);
  }

  salvar();
}
function toggleCarrinho(){
  carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  atualizar();

  document.getElementById("carrinho").classList.toggle("ativo");
}

// BUSCA
document.addEventListener("DOMContentLoaded", () => {
  carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  atualizar();
});
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("busca").addEventListener("input", e => {
    let texto = e.target.value.toLowerCase();
    let filtrados = produtos.filter(p => p.nome.toLowerCase().includes(texto));
    render(filtrados);
  });

  render();
});

function voltarTopo(){
  window.scrollTo({top:0,behavior:"smooth"});
  if(localStorage.getItem("abrirCarrinho") === "true"){
  toggleCarrinho();
  localStorage.removeItem("abrirCarrinho");
}
}function verProduto(nome){
  localStorage.setItem("produto", nome);
  window.location.href = "produto.html";
}
function finalizarCompra(){
  if(carrinho.length === 0){
    alert("Carrinho vazio!");
    return;
  }

  // salva carrinho
  localStorage.setItem("carrinhoFinal", JSON.stringify(carrinho));

  // limpa carrinho atual
  carrinho = [];
  atualizar();

  // vai pra tela de sucesso
  window.location.href = "pagamento.html";
}
// ANIMAÇÃO AO CARREGAR
document.addEventListener("DOMContentLoaded", () => {
    if(localStorage.getItem("abrirCarrinho") === "true"){
  toggleCarrinho();
  localStorage.removeItem("abrirCarrinho");
}
  render();

  document.body.style.opacity = 0;
  setTimeout(() => {
    document.body.style.transition = "0.5s";
    document.body.style.opacity = 1;
  }, 100);
});
document.getElementById("busca").addEventListener("input", function(e){
  let texto = e.target.value.toLowerCase();

  let filtrados = produtos.filter(p =>
    p.nome.toLowerCase().includes(texto)
  );

  renderFiltrado(filtrados);
});
function renderFiltrado(lista){
  let area = document.getElementById("produtos");
  area.innerHTML = "";

  lista.forEach((p,i)=>{
    area.innerHTML += `
      <div class="card">
        <img src="${p.img}">
        <h3>${p.nome}</h3>
        <p>R$ ${p.preco}</p>
        <button onclick="add(${i})">Comprar</button>
      </div>
    `;
  });
}
setInterval(() => {
  carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  atualizar();
}, 1000);
function atualizarCarrinho(){
  let lista = document.getElementById("lista");
  let total = 0;

  if(!lista) return;

  lista.innerHTML = "";

  carrinho.forEach((p, i)=>{
    total += p.preco * p.qtd;

    lista.innerHTML += `
      <li>
        <img src="${p.img}" width="40">
        ${p.nome}
        <div>
          <button onclick="menos(${i})">-</button>
          ${p.qtd}
          <button onclick="mais(${i})">+</button>
        </div>
        <strong>R$ ${p.preco * p.qtd}</strong>
      </li>
    `;
  });

  document.getElementById("total").innerText = total;
  document.getElementById("contador").innerText = carrinho.length;
}