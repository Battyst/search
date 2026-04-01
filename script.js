const produtos = [
  { nome: "Notebook", categoria: "Eletrônico" },
  { nome: "Camiseta", categoria: "Roupa" },
  { nome: "Liquidificador", categoria: "Casa" },
  { nome: "Fone de ouvido", categoria: "Eletrônico" },
  { nome: "Sofá", categoria: "Casa" }
];


const lista = document.getElementById("lista");
const input = document.getElementById("inputBusca");
const msg = document.getElementById("msg"); 


function renderizar(listaProdutos) {
  lista.innerHTML = "";

  listaProdutos.forEach(produto => {
    const li = document.createElement("li");

    li.innerHTML = `
      <div class="item-nome">${produto.nome}</div>
      <div class="item-categoria">${produto.categoria}</div>
    `;

    li.addEventListener("click", () => {
      input.value = produto.nome;
    });

    lista.appendChild(li);
  });


  if (listaProdutos.length === 0) {
    msg.style.display = "block";

    if (input.value === "") {
      msg.textContent = "Digite algo para buscar";
    } else {
      msg.textContent = `Nenhum resultado para "${input.value}"`;
    }

  } else {
    msg.style.display = "none";
  }
}


renderizar(produtos);


input.addEventListener("input", () => {
  const valor = input.value.toLowerCase();

  const filtrados = produtos
    .filter(produto =>
      produto.nome.toLowerCase().includes(valor) ||
      produto.categoria.toLowerCase().includes(valor)
    )
    .sort((a, b) => {
      const nomeA = a.nome.toLowerCase();
      const nomeB = b.nome.toLowerCase();

      if (nomeA.startsWith(valor)) return -1;
      if (nomeB.startsWith(valor)) return 1;

      return 0;
    });

  renderizar(filtrados);
});

