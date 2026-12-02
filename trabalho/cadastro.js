
const formCadastro = document.getElementById("formCadastro");
const campoCep = document.getElementById("cep");
const campoCpf = document.getElementById("cpf");
const campoTelefone = document.getElementById("telefone");
const mensagem = document.getElementById("mensagem");


async function carregarAgencias() {

    const selectAgencia = document.getElementById("agencia");

    try {

        const resposta = await fetch("/api/agencias");

        if (!resposta.ok) {
            throw new Error("Erro ao carregar agências.");
        }

        const dados = await resposta.json();

        const agencias = Array.isArray(dados) ? dados : dados.agencias;

        selectAgencia.innerHTML = '<option value="">Selecione uma agência</option>';

        agencias.forEach(agencia => {

            const option = document.createElement("option");

            option.value = agencia.id_agencia ?? agencia.id;

            option.textContent =
                `${agencia.codigo} - ${agencia.nome} (${agencia.cidade}/${agencia.uf})`;

            selectAgencia.appendChild(option);

        });

    } catch (erro) {

        selectAgencia.innerHTML =
            '<option value="">Erro ao carregar agências</option>';

        console.error(erro);

    }

}



async function buscarCep(cep) {

    const numeroCep = cep.replace(/\D/g, "");

    if (numeroCep.length !== 8) {
        mensagem.textContent = "Digite um CEP válido.";
        return;
    }

    try {

        const resposta = await fetch(
            `https://viacep.com.br/ws/${numeroCep}/json/`
        );

        const dados = await resposta.json();

        if (dados.erro) {
            mensagem.textContent = "CEP não encontrado.";
            return;
        }

        document.getElementById("logradouro").value = dados.logradouro;
        document.getElementById("cidade").value = dados.localidade;
        document.getElementById("uf").value = dados.uf;


        document.getElementById("logradouro").readOnly = true;
        document.getElementById("cidade").readOnly = true;
        document.getElementById("uf").readOnly = true;

        mensagem.textContent = "";

    } catch (erro) {

        mensagem.textContent = "Erro ao consultar o CEP.";

        console.error(erro);

    }

}

campoCep.addEventListener("blur", () => {
    buscarCep(campoCep.value);
});

async function buscarCep(cep) {

    const numeroCep = cep.replace(/\D/g, "");

    if (numeroCep.length !== 8) {
        mensagem.textContent = "Digite um CEP válido.";
        return;
    }

    try {

        const resposta = await fetch(
            `https://viacep.com.br/ws/${numeroCep}/json/`
        );

        const dados = await resposta.json();

        if (dados.erro) {
            mensagem.textContent = "CEP não encontrado.";
            return;
        }

        document.getElementById("logradouro").value = dados.logradouro;
        document.getElementById("cidade").value = dados.localidade;
        document.getElementById("uf").value = dados.uf;

        // Bloqueia edição dos campos preenchidos pelo ViaCEP
        document.getElementById("logradouro").readOnly = true;
        document.getElementById("cidade").readOnly = true;
        document.getElementById("uf").readOnly = true;

        mensagem.textContent = "";

    } catch (erro) {

        mensagem.textContent = "Erro ao consultar o CEP.";

        console.error(erro);

    }

}

campoCep.addEventListener("blur", () => {
    buscarCep(campoCep.value);
});
