const tamagochiData = './tamagochis.json';
// Variável para controlar a animação
let animationInterval;

async function getTamagochis() {
    const data = [];
    const response = await fetch(tamagochiData);
    const tamagochis = await response.json();

    tamagochis.forEach(e => {
        data.push({
            egg: e.egg,
            tamagochi: e.tamagochi,
            frames: e.frames,
            className: e.className,
            element: e.element
        })
    });

    return data;
}


function animateFrames(imgElement, frames) {
    let currentFrame = 0;
    // Limpa animação anterior
    imgElement.src = frames[0];

    if (animationInterval) clearInterval(animationInterval);

    animationInterval = setInterval(() => {
        currentFrame = (currentFrame + 1) % frames.length;
        imgElement.src = frames[currentFrame];
    }, 200);
}

function renderRandomTamagochi(randomTamagochi) {

    const egg = document.getElementById('egg');
    const tamagochi = document.getElementById('tamagochi');

    // Para animação anterior e esconde as imagens
    if (animationInterval) clearInterval(animationInterval);
    egg.style.display = 'none';
    tamagochi.style.display = 'none';

    // Mostrar ovo
    egg.src = randomTamagochi.egg;
    egg.style.display = 'block';

    setTimeout(() => {
        // Esconder ovo e mostrar tamagochi
        egg.style.display = 'none';
        tamagochi.style.display = 'block';
        tamagochi.className = randomTamagochi.className

        if (randomTamagochi.frames) {
            // Se tem múltiplos frames, anima
            animateFrames(tamagochi, randomTamagochi.frames);
        } else {
            // Se é GIF ou imagem estática, só troca src
            tamagochi.src = randomTamagochi.tamagochi;
        }
    }, 3000); // depois de 3 segundos
}

function habitat(tamagochi) {
    const tamagochiHabitat = `assets/habitats/${tamagochi.element}Habitat.png`
    const habitat = document.getElementById('habitat');

    setTimeout(() => { habitat.src = tamagochiHabitat }, 3000);
}

function timePass() {
    const skyColor = document.getElementById('sky');
    const periods = ['morning', 'afternoon', 'night'];
    let index = 0;

    setInterval(() => {
        skyColor.className = `sky ${periods[index]}`;
        index = (index + 1) % periods.length; // volta pro início depois do night
    }, 420000); // 7 minutos por período
}



async function startGame() {
    const tamagochis = await getTamagochis(); 
    const randomIndex = Math.floor(Math.random() * tamagochis.length);
    const randomTamagochi = tamagochis[randomIndex];

    timePass();
    renderRandomTamagochi(randomTamagochi);
    habitat(randomTamagochi);
}
startGame();
