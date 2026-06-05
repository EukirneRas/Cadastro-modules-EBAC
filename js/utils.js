export function validarCliente(nome, email) {

    if (!nome.trim()) {
        return "Informe o nome.";
    }

    if (!email.trim()) {
        return "Informe o e-mail.";
    }

    const regex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(email)) {
        return "E-mail inválido.";
    }

    return null;
}

export function exibirMensagem(elemento, texto, tempo = 3000) {

    elemento.textContent = texto;

    setTimeout(() => {
        elemento.textContent = "";
    }, tempo);
}

export function formatarCliente(cliente) {
    return `${cliente.nome} - ${cliente.email}`;
}