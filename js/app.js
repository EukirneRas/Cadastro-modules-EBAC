import { ClienteService } from "./classes.js";

import {
    validarCliente,
    exibirMensagem,
    formatarCliente
} from "./utils.js";

const service = new ClienteService();

const form = document.getElementById("clienteForm");
const listaClientes = document.getElementById("listaClientes");
const mensagem = document.getElementById("mensagem");

document.addEventListener(
    "DOMContentLoaded",
    carregarClientes
);

form.addEventListener(
    "submit",
    cadastrarCliente
);

async function cadastrarCliente(event) {

    event.preventDefault();

    const nome =
        document.getElementById("nome").value;

    const email =
        document.getElementById("email").value;

    const erro = validarCliente(nome, email);

    if (erro) {
        exibirMensagem(mensagem, erro);
        return;
    }

    const cliente = {
        nome,
        email
    };

    try {

        await service.cadastrar(cliente);

        form.reset();

        exibirMensagem(
            mensagem,
            "Cliente cadastrado com sucesso!"
        );

        carregarClientes();

    } catch (error) {

        exibirMensagem(
            mensagem,
            "Erro ao cadastrar cliente."
        );

        console.error(error);
    }
}

async function carregarClientes() {

    try {

        const clientes = await service.listar();

        listaClientes.innerHTML = "";

        const itens = clientes.map(cliente => {

            const li = document.createElement("li");

            li.innerHTML = `
                <span>${formatarCliente(cliente)}</span>
                <button
                    class="excluir"
                    data-id="${cliente._id}">
                    Excluir
                </button>
            `;

            return li;
        });

        itens.forEach(item =>
            listaClientes.appendChild(item)
        );

        const totalClientes =
            clientes.reduce(
                (acumulador) => acumulador + 1,
                0
            );

        console.log(
            `Total de clientes: ${totalClientes}`
        );

    } catch (error) {

        console.error(error);

        exibirMensagem(
            mensagem,
            "Erro ao carregar clientes."
        );
    }
}

listaClientes.addEventListener(
    "click",
    async (event) => {

        if (
            event.target.classList.contains(
                "excluir"
            )
        ) {

            const id =
                event.target.dataset.id;

            try {

                await service.excluir(id);

                exibirMensagem(
                    mensagem,
                    "Cliente removido."
                );

                carregarClientes();

            } catch (error) {

                console.error(error);

                exibirMensagem(
                    mensagem,
                    "Erro ao remover cliente."
                );
            }
        }
    }
);