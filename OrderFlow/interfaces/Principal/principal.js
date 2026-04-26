
let pedidos = [
  { id: 1, nome: "João da Silva", status: "recebido" },
  { id: 2, nome: "Maria Aparecida", status: "recebido" },
  { id: 3, nome: "Pedro José", status: "recebido" }
];

function renderPedidos() {

  document.getElementById("recebido").innerHTML = "<h3>Recebidos</h3>";
  document.getElementById("producaoCol").innerHTML = "<h3>Produção</h3>";
  document.getElementById("concluido").innerHTML = "<h3>Concluídos</h3>";

  let total = pedidos.length;
  let prod = 0;
  let conc = 0;

  pedidos.forEach(p => {

    let div = document.createElement("div");
    div.className = "order";
    div.innerHTML = `
      <strong>PEDIDO #00${p.id}</strong>
      <small>${p.nome}</small>
      <button onclick="avancar(${p.id})">Avançar</button>
    `;

    if (p.status === "recebido") {
      document.getElementById("recebido").appendChild(div);
    }
    else if (p.status === "producao") {
      document.getElementById("producaoCol").appendChild(div);
      prod++;
    }
    else if (p.status === "concluido") {
      document.getElementById("concluido").appendChild(div);
      conc++;
    }

  });

  document.getElementById("total").innerText = total;
  document.getElementById("producao").innerText = prod;
  document.getElementById("concluidos").innerText = conc;
}

function avancar(id) {

  pedidos = pedidos.map(p => {

    if (p.id === id) {
      if (p.status === "recebido") p.status = "producao";
      else if (p.status === "producao") p.status = "concluido";
    }

    return p;
  });

  renderPedidos();
}

renderPedidos();
