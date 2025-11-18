const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const textElement = document.getElementById('text');
const nextBtn = document.getElementById('nextBtn');
const container = document.getElementById('container');
const bgMusic = document.getElementById('bgMusic');

bgMusic.volume = 0.2;

const messages = [
    "Hola mi chiquitín, quería escribirte algo cortito por nuestro segundo mes.",
    "La verdad aprecio mucho estar con vos.",
    "Siendo mi primer novio, aprendí muchas cosas tanto de vos, de mí y de nuestra relación.",
    "El hecho de sentir, tocar, querer, extrañar...",
    "Te pido mil disculpas si soy un mal novio (soy nuevo jeje).",
    "Me encanta la forma en la que me miras, se nota que me amas y me querés.",
    "Tu humor me encanta y me haces sentir muy tranquilo y muy feliz.",
    "Cuando me pediste que seamos novios, perdón si dudé.",
    "Pero estoy seguro que no me voy a arrepentir nunca de que seas mi primer novio.",
    "Agradezco mucho que hayas aparecido como mi segundo amigo y mi primer novio.",
    "Agradezco mucho que seas sincero y directo conmigo.",
    "Te hice una carta porque es lo que un manhwa boy haría jeje. 💖"
];

let currentMessage = 0;

function sparkleEffect() {
    for (let i = 0; i < 10; i++) {
        const bright = document.createElement('div');
        bright.classList.add('bright');
        bright.style.left = Math.random()*100 + "%";
        bright.style.top = Math.random()*100 + "%";
        container.appendChild(bright);
        setTimeout(() => container.removeChild(bright), 800);
    }
}

envelope.addEventListener('click', () => {
    envelope.classList.add('open');
    bgMusic.play().catch(() => console.log("Click para activar audio"));
    setTimeout(() => {
        envelope.style.display = 'none';
        letter.style.display = 'block';
        sparkleEffect();
        typeMessage(messages[currentMessage]);
    }, 800);
});

function typeMessage(message, index = 0) {
    if (index < message.length) {
        textElement.innerHTML += message.charAt(index);
        setTimeout(() => typeMessage(message, index + 1), 40);
    } else {
        sparkleEffect();
        nextBtn.style.display = 'inline';
    }
}

nextBtn.addEventListener('click', () => {
    nextBtn.style.display = 'none';
    currentMessage++;
    if (currentMessage < messages.length) {
        textElement.innerHTML = "";
        sparkleEffect();
        typeMessage(messages[currentMessage]);
    } else {
        sparkleEffect();
        setTimeout(() => {
            letter.style.display = 'none';

            // Animar cierre del sobre
            envelope.classList.remove('open');
            envelope.classList.add('close');

            // Mostrar mensaje final después de que el sobre desaparezca
            setTimeout(() => {
                const finalMsg = document.createElement('div');
                finalMsg.innerText = "¡Te amo, Kin! 💖";
                finalMsg.style.position = 'absolute';
                finalMsg.style.top = '50%';
                finalMsg.style.left = '50%';
                finalMsg.style.transform = 'translate(-50%, -50%)';
                finalMsg.style.fontSize = '3em';
                finalMsg.style.color = '#FF6B81';
                finalMsg.style.textShadow = '0 0 20px #FFD1DC, 0 0 40px #FFC0CB';
                finalMsg.style.zIndex = '10'; // Asegura que esté al frente
                container.appendChild(finalMsg);

                sparkleEffect();
                setInterval(createHeart, 500);
                setInterval(createSparkle, 500);
            }, 1000); // coincide con la duración del cierre del sobre
        }, 800);
    }
});


function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 95 + "%";
    heart.style.fontSize = (25 + Math.random()*25) + "px";
    heart.innerText = "❤️";
    container.appendChild(heart);
    setTimeout(() => container.removeChild(heart), 8000);
}

function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    sparkle.style.left = Math.random()*100 + "%";
    sparkle.style.top = Math.random()*100 + "%";
    container.appendChild(sparkle);
    setTimeout(() => container.removeChild(sparkle), 4000);
}

setInterval(createHeart, 700);
setInterval(createSparkle, 1000);
