let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

let total = 0;
let html = "";

carrinho.forEach(p => {
  total += p.preco * p.qtd;

  html += `
    <div style="display:flex; gap:10px; margin:10px 0; align-items:center;">
      <img src="${p.img}" style="width:60px; height:60px; object-fit:cover; border-radius:8px;">
      <div>
        <strong>${p.nome}</strong><br>
        Qtd: ${p.qtd}<br>
        Subtotal: R$ ${p.preco * p.qtd}
      </div>
    </div>
  `;
});

document.getElementById("resumo").innerHTML = `
  ${html}
  <hr>
  <strong>Total: R$ ${total}</strong>
`;
let total = 0;
let html = "";

carrinho.forEach(p => {
  let subtotal = p.preco * p.qtd;
  total += subtotal;

  html += `
    <div style="display:flex; gap:10px; margin:10px 0; align-items:center;">
      <img src="${p.img}" style="width:60px; height:60px; object-fit:cover; border-radius:8px;">
      <div>
        <strong>${p.nome}</strong><br>
        Qtd: ${p.qtd}<br>
        Subtotal: R$ ${subtotal}
      </div>
    </div>
  `;
});

document.getElementById("resumo").innerHTML = `
  ${html}
  <hr>
  <h3>Total: R$ ${total}</h3>
`;

function pagar(){
  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  if(carrinho.length === 0){
    alert("Carrinho vazio!");
    return;
  }

  // salva o pedido FINAL pra página de sucesso
  localStorage.setItem("pedidoFinal", JSON.stringify(carrinho));

  // limpa carrinho normal
  localStorage.removeItem("carrinho");

  // vai pra página de sucesso
  window.location.href = "sucesso.html";
}