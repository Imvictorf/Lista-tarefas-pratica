const input = document.getElementById('nova-tarefa');
const botao = document.getElementById('btn-adicionar');
const lista = document.getElementById('lista-tarefas');
const contador = document.getElementById('contador');

function adicionarTarefa() {

    const texto = input.value.trim();

    if (texto === '') return;

    const item = criarItem(texto);
    lista.appendChild(item);
    input.value = '';
    input.focus();
    atualizarContador();
}

function criarItem(texto) {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = texto;

    span.addEventListener('click', () => {
        li.classList.toggle('concluida');
        atualizarContador();
    });

    const botaoDeletar = document.createElement('button');
    botaoDeletar.type = 'button';
    botaoDeletar.textContent = 'Remover';
    botaoDeletar.addEventListener('click', () => {
        li.remove();
        atualizarContador();
    });

    li.appendChild(span);
    li.appendChild(botaoDeletar);
    return li;
}

botao.addEventListener('click', adicionarTarefa);

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') adicionarTarefa();
});

function atualizarContador() {
    const total = lista.querySelectorAll('li').length;
    const concluidas = lista.querySelectorAll('li.concluida').length;
    contador.textContent = `${concluidas}/${total} Concluidas`;
}

