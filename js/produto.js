let nome = localStorage.getItem("produto");
let p = produtos.find(x => x.nome === nome);

let qtd = 1;

let area = document.getElementById("detalhe");

function renderProduto(){
  area.innerHTML = `
  <div class="box-produto">

    <div class="galeria">
      <img id="img-principal" src="${p.img}" class="principal">

      <div class="miniaturas">
        ${galeria(p.imagens)}
      </div>
    </div>

    <div class="info-produto">
      <h1>${p.nome}</h1>

      <div class="estrelas">
        ${estrelas(Math.round(p.avaliacao))}
      </div>

      <p class="preco">R$ ${p.preco}</p>

      <p class="desc">${p.desc}</p>

      <h3>Especificações</h3>
      ${specs(p.specs)}

      <button onclick="addCarrinho()">Adicionar ao Carrinho</button>
      <button onclick="comprarAgora()">Comprar Agora</button>
    </div>

  </div>
`;
}

function maisQtd(){
  qtd++;
  atualizar();
}

function menosQtd(){
  if(qtd > 1) qtd--;
  atualizar();
}

function atualizar(){
  document.getElementById("qtd").innerText = qtd;
  document.getElementById("subtotal").innerText = p.preco * qtd;
}

function addCarrinho(){
  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  let item = carrinho.find(x => x.nome === p.nome);

  if(item){
    item.qtd += qtd;
  } else {
    carrinho.push({...p, qtd:qtd});
  }

  localStorage.setItem("carrinho", JSON.stringify(carrinho));

  // sinal pra abrir carrinho
  localStorage.setItem("abrirCarrinho", "true");

  // volta pra loja
  window.location.href = "index.html";
}

function comprarAgora(){
  addCarrinho();

  localStorage.setItem("abrirCarrinho", "true");

  window.location.href = "index.html";
}

function voltar(){
  window.location.href = "index.html";
}

renderProduto();
function estrelas(n){
  let html = "";
  for(let i=1;i<=5;i++){
    html += i <= n ? "⭐" : "☆";
  }
  return html;
}
function galeria(imagens){
  let html = "";

  imagens.forEach(img=>{
    html += `<img src="${img}" onclick="trocarImagem('${img}')">`;
  });

  return html;
}

function trocarImagem(src){
  document.getElementById("img-principal").src = src;
}
function specs(lista){
  let html = "<ul>";

  lista.forEach(s=>{
    html += `<li>${s}</li>`;
  });

  html += "</ul>";
  return html;
}