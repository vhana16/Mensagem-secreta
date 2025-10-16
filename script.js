const btn = document.getElementById('btnToggle');
const mensagem = document.getElementById('mensagem');

btn.addEventListener('click', ()=> {
    mensagem.classList.toggle('show');
    if (mensagem.classList.contains('show')) {
        btn.textContent = 'Esconder Mensagem';
    } else {
        btn.textContent = 'Mostrar Mensagem';
    }
});