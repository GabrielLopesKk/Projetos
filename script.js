// PRODUTOS
let produtos = [
  { nome: "Camiseta", preco: 80, img: "img/camiseta.jpg" },
  { nome: "Tênis", preco: 200, img: "img/tenis.jpg" },
  { nome: "Boné", preco: 40, img: "img/bone.jpg" }
];

// CARRINHO
let carrinho = [];

// MOSTRAR PRODUTOS
function render() {
  let area = document.getElementById("produtos");

  area.innerHTML = "";

  produtos.forEach(p => {
    area.innerHTML += `
      <div class="card">
        <img src="${p.img}">
        <h3>${p.nome}</h3>
        <p>R$ ${p.preco}</p>
        <button onclick="add('${p.nome}')">Comprar</button>
      </div>
    `;
  });
}

// ADICIONAR
function add(nome) {
  let produto = produtos.find(p => p.nome === nome);
  carrinho.push(produto);
  atualizar();
}

// ATUALIZAR
function atualizar() {
  let lista = document.getElementById("lista");
  let total = 0;

  lista.innerHTML = "";

  carrinho.forEach(p => {
    total += p.preco;
    lista.innerHTML += `<li>${p.nome}</li>`;
  });

  document.getElementById("total").innerText = total;
  document.getElementById("contador").innerText = carrinho.length;
}

// ABRIR CARRINHO
function toggleCarrinho() {
  document.getElementById("carrinho").classList.toggle("ativo");
}

// INICIAR
window.onload = render;