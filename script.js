// Seleciona todos os cards
const cards = document.querySelectorAll('.card');

// Adiciona eventos de mouse para cada card
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        console.log(`Você está visualizando: ${card.querySelector('h2').textContent}`);
    });

    card.addEventListener('mouseleave', () => {
        console.log(`Saiu do card: ${card.querySelector('h2').textContent}`);
    });
});