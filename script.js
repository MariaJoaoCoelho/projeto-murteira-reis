// ===============================
// ARRAY DE PEDIDOS (EM MEMÓRIA)
// ===============================

let pedidos = [];


// ===============================
// ELEMENTOS DOM
// ===============================

const formPedido = document.getElementById("formPedido");

const listaPedidos = document.getElementById("listaPedidos");

const mensagem = document.getElementById("mensagem");

const totalPedidos = document.getElementById("totalPedidos");


// ===============================
// EVENTO SUBMIT FORMULÁRIO
// ===============================

formPedido.addEventListener("submit", function(evento) {

    // Impede refresh da página
    evento.preventDefault();


    // ===============================
    // CAPTURAR VALORES
    // ===============================

    const nome = document.getElementById("nome").value.trim();

    const telefone = document.getElementById("telefone").value.trim();

    const email = document.getElementById("email").value.trim();

    const categoria = document.getElementById("categoria").value;

    const descricao = document.getElementById("descricao").value.trim();

    const modelo = document.getElementById("modelo").value;


    // ===============================
    // VALIDAÇÃO BÁSICA
    // ===============================

    if(nome === "" || telefone === "") {

        mostrarMensagem(
            "Nome e telefone são obrigatórios.",
            "erro"
        );

        return;
    }


    // Validação telefone simples
    if(telefone.length < 9) {

        mostrarMensagem(
            "O número de telefone deve ter 9 dígitos.",
            "erro"
        );

        return;
    }


    // ===============================
    // CRIAR OBJETO PEDIDO
    // ===============================

    const novoPedido = {

    id: Date.now(),

    nome: nome,

    telefone: telefone,

    email: email,

    categoria: categoria,

    modelo: modelo,

    descricao: descricao,

    createdAt: new Date().toLocaleString()

};


    // ===============================
    // GUARDAR EM ARRAY
    // ===============================

    pedidos.push(novoPedido);

    atualizarContador();



    // ===============================
    // FEEDBACK
    // ===============================

    mostrarMensagem(
        "Pedido registado com sucesso.",
        "sucesso"
    );


    // ===============================
    // LIMPAR FORMULÁRIO
    // ===============================

    formPedido.reset();


    // ===============================
    // ATUALIZAR LISTA
    // ===============================

    mostrarPedidos(pedidos);

});


// ===============================
// MOSTRAR PEDIDOS
// ===============================

function mostrarPedidos(lista) {

    // Limpar HTML
    listaPedidos.innerHTML = "";


    // ===============================
    // ESTADO VAZIO
    // ===============================

    if(lista.length === 0) {

        listaPedidos.innerHTML = `
            <p class="estado-vazio">
                Sem pedidos registados.
            </p>
        `;

        return;
    }


    // ===============================
    // CRIAR CARDS DINÂMICOS
    // ===============================

    lista.forEach(function(pedido) {

        const card = document.createElement("article");

        card.classList.add("card-pedido");


        card.innerHTML = `

            <h3>${pedido.nome}</h3>

            <p>
                <strong>Telefone:</strong>
                ${pedido.telefone}
            </p>

            <p>
                <strong>Email:</strong>
                ${pedido.email || "Não indicado"}
            </p>

            <p>
                <strong>Modelo:</strong>
                ${pedido.modelo || "Não selecionado"}
            </p>

            <p>
                <strong>Descrição:</strong>
                ${pedido.descricao || "Sem descrição"}
            </p>

            <p>
                <strong>Data:</strong>
                ${pedido.createdAt}
            </p>

            <button onclick="removerPedido(${pedido.id})">
                Remover
            </button>

        `;

        listaPedidos.appendChild(card);

    });

}


// ===============================
// REMOVER PEDIDO
// ===============================

function removerPedido(id) {

    pedidos = pedidos.filter(function(pedido) {

        return pedido.id !== id;

    });


    mostrarPedidos(pedidos);

    atualizarContador();


    mostrarMensagem(
        "Pedido removido com sucesso.",
        "sucesso"
    );

}


// ===============================
// FILTRAR PEDIDOS
// ===============================

function filtrarPedidos(categoria) {

    // Todos
    if(categoria === "Todos") {

        mostrarPedidos(pedidos);

        return;
    }


    // Filtrar
    const pedidosFiltrados = pedidos.filter(function(pedido) {

        return pedido.categoria === categoria;

    });


    mostrarPedidos(pedidosFiltrados);

}


// ===============================
// ATUALIZAR CONTADOR
// ===============================

function atualizarContador() {

    totalPedidos.textContent = pedidos.length;

}


// ===============================
// FEEDBACK VISUAL
// ===============================

function mostrarMensagem(texto, tipo) {

    mensagem.textContent = texto;


    // Classes CSS
    mensagem.className = "";


    if(tipo === "sucesso") {

        mensagem.classList.add("mensagem-sucesso");

    }

    else {

        mensagem.classList.add("mensagem-erro");

    }


    // Remover mensagem após 3 segundos
    setTimeout(function() {

        mensagem.textContent = "";

        mensagem.className = "";

    }, 3000);

}

// ===============================
// RECEBER MODELO DA GALERIA
// ===============================

const parametros = new URLSearchParams(window.location.search);

const modeloSelecionado = parametros.get("modelo");

const campoModelo = document.getElementById("modelo");

if(modeloSelecionado && campoModelo) {

    campoModelo.value = modeloSelecionado;

}

// ===============================
// ESTADO INICIAL
// ===============================

mostrarPedidos(pedidos);