const formTarefas = document.querySelector('#formTarefas');
const divListaTarefas = document.querySelector('#divListaTarefas');

const tarefas = []

formTarefas.addEventListener('submit', event => {
    event.preventDefault();

    const objFormulario = new FormData(formTarefas);

    const objLiteralTarefa = {
        titulo: objFormulario.get('titulo'),
        responsavel: objFormulario.get('responsavel'),
        descricao: objFormulario.get('descricao'),
        prioridade: objFormulario.get('prioridade')
    }
    tarefas.push(objLiteralTarefa);

    formTarefas.reset();

    listarTarefas();
});

const listarTarefas = () => {
    divListaTarefas.innerHTML = ''
    tarefas.forEach((elem, i) => {
    const divTarefa = document.createElement('div');
    divTarefa.setAttribute('class', `tarefa ${elem.prioridade}`);
    

    divTarefa.innerHTML = `
        <div class="caixa">
                <div class="tarefaPrioridade">
                    <h2 class="titulo">${elem.titulo}</h2>
                    <p class="tituloResponsavel"><span>Responsável:</span> ${elem.responsavel}</p>
                    <p class="descTarefa">${elem.descricao}</p>
                    <h5 class="tipoPrioridade">${elem.prioridade}</h5>
                </div>
            </div>
    `;
   
    if (elem.prioridade === 'Baixa') {
        divTarefa.querySelector('.tipoPrioridade').classList.add('baixa');
    }else if (elem.prioridade === 'Média') {
        divTarefa.querySelector('.tipoPrioridade').classList.add('media');
    }else if (elem.prioridade === 'Alta') {
        divTarefa.querySelector('.tipoPrioridade').classList.add('alta');
    }
    divListaTarefas.appendChild(divTarefa);
    });
}