let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

let area = document.getElementById("resumo");

function renderSucesso(){
  let total = 0;

  if(!carrinho.length){
    area.innerHTML = "<h2>Nenhum produto encontrado 😢</h2>";
    return;
  }

  let html = "";

  carrinho.forEach(p => {
    let subtotal = p.preco * p.qtd;
    total += subtotal;

    html += `
      <div class="item-sucesso">
        <img src="${p.img}" width="70">

        <div class="info-sucesso">
          <h3>${p.nome}</h3>
          <p>Quantidade: ${p.qtd}</p>
          <p>Subtotal: R$ ${subtotal}</p>
        </div>
      </div>
    `;
  });

  area.innerHTML = `
    <h2>Resumo do Pedido</h2>
    ${html}
    <hr>
    <h2>Total: R$ ${total}</h2>
  `;
}

function voltarLoja(){
  window.location.href = "index.html";
}

renderSucesso();
