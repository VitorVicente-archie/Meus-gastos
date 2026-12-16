const form = document.querySelector("#form");
const descricao = document.querySelector("#descricao");
const valor = document.querySelector("#valor");
const categoria = document.querySelector("#categoria");
const lista = document.querySelector("#lista");
const mensagem = document.querySelector("#mensagem");
let gastos = JSON.parse(localStorage.getItem("meusGastos") || "[]");

function salvarDados() {
  localStorage.setItem("meusGastos", JSON.stringify(gastos));
}

function dinheiro(numero) {
  return Number(numero).toLocaleString("pt-BR", {
    style: "currency", currency: "BRL"
  });
}

function mostrarGastos() {
  const busca = document.querySelector("#busca").value.toLowerCase();
  const filtro = document.querySelector("#filtro").value;
  lista.innerHTML = "";

  const encontrados = gastos.filter(gasto =>
    gasto.descricao.toLowerCase().includes(busca) &&
    (filtro === "" || gasto.categoria === filtro)
  );

  encontrados.forEach(gasto => {
    const item = document.createElement("li");
    const texto = document.createElement("span");
    texto.textContent = `${gasto.descricao} - ${gasto.categoria} - ${dinheiro(gasto.valor)} `;

    const editar = document.createElement("button");
    editar.textContent = "Editar";
    editar.className = "secundario";
    editar.onclick = () => editarGasto(gasto.id);

    const excluir = document.createElement("button");
    excluir.textContent = "Excluir";
    excluir.className = "excluir";
    excluir.onclick = () => excluirGasto(gasto.id);

    item.append(texto, editar, excluir);
    lista.appendChild(item);
  });

  document.querySelector("#vazio").hidden = encontrados.length > 0;
  const total = gastos.reduce((soma, gasto) => soma + Number(gasto.valor), 0);
  document.querySelector("#total").textContent = dinheiro(total);
}

form.addEventListener("submit", evento => {
  evento.preventDefault();
  const nome = descricao.value.trim();
  const preco = Number(valor.value);
  const tipo = categoria.value;

  if (!nome || !tipo || !valor.value) {
    mensagem.textContent = "Preencha todos os campos.";
    return;
  }
  if (!Number.isFinite(preco) || preco <= 0) {
    mensagem.textContent = "O valor precisa ser maior que zero.";
    return;
  }

  const id = document.querySelector("#editando").value;
  if (id) {
    const gasto = gastos.find(item => item.id === id);
    gasto.descricao = nome;
    gasto.valor = preco;
    gasto.categoria = tipo;
  } else {
    gastos.push({ id: String(Date.now()), descricao: nome, valor: preco, categoria: tipo });
  }

  salvarDados();
  form.reset();
  document.querySelector("#editando").value = "";
  document.querySelector("#salvar").textContent = "Adicionar";
  document.querySelector("#cancelar").hidden = true;
  mensagem.textContent = "";
  mostrarGastos();
});

function editarGasto(id) {
  const gasto = gastos.find(item => item.id === id);
  if (!gasto) return;
  document.querySelector("#editando").value = id;
  descricao.value = gasto.descricao;
  valor.value = gasto.valor;
  categoria.value = gasto.categoria;
  document.querySelector("#salvar").textContent = "Salvar alteração";
  document.querySelector("#cancelar").hidden = false;
}

function excluirGasto(id) {
  if (!confirm("Deseja excluir este gasto?")) return;
  gastos = gastos.filter(gasto => gasto.id !== id);
  salvarDados();
  mostrarGastos();
}

document.querySelector("#cancelar").addEventListener("click", () => {
  form.reset();
  document.querySelector("#editando").value = "";
  document.querySelector("#salvar").textContent = "Adicionar";
  document.querySelector("#cancelar").hidden = true;
  mensagem.textContent = "";
});

document.querySelector("#busca").addEventListener("input", mostrarGastos);
document.querySelector("#filtro").addEventListener("change", mostrarGastos);
mostrarGastos();
.
