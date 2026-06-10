const input = document.getElementById('nova-tarefa');
const botao = document.getElementById('btn-adicionar');
const lista = document.getElementById('lista-tarefas');

function adicionarTarefa() {

    const texto = input.value.trim();

    if (texto === '') return;

    const item = criarItem(texto);
    lista.appendChild(item);
    input.value = '';
    input.focus();
}

function criarItem(texto) {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = texto;

    const botaoDeletar = document.createElement('button');
    botaoDeletar.type = 'button';
    botaoDeletar.textContent = 'Remover';
    botaoDeletar.addEventListener('click', () => {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(botaoDeletar);

    return li;
}

botao.addEventListener('click', adicionarTarefa);

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') AdicionarTarefa();
});