export class ClienteService {

    constructor() {
        this.url =
            "https://crudcrud.com/api/6d5124e61cf341128b3c2af086f930fd/clientes";
    }

    async listar() {
        const resposta = await fetch(this.url);
        return await resposta.json();
    }

    async cadastrar(cliente) {
        const resposta = await fetch(this.url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(cliente)
        });

        return resposta;
    }

    async excluir(id) {
        return await fetch(`${this.url}/${id}`, {
            method: "DELETE"
        });
    }
}