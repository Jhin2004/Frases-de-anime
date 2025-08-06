// Elementos del DOM
const charactersSection = document.getElementById('charactersSection');
const phraseSection = document.getElementById('phraseSection');
const characterName = document.getElementById('characterName');
const animeName = document.getElementById('animeName');
const phraseText = document.getElementById('phraseText');
const backBtn = document.getElementById('backBtn');

// Las frases de amor
const phrases = [
    {
        character: "Escanor",
        anime: "Nanatsu no Taizai",
        phrase: "No eres la persona que debería caminar a mi lado… Porque tú eres el sol que me guía, el que ilumina mi peor oscuridad."
    },
    {
        character: "Meliodas",
        anime: "Nanatsu no Taizai",
        phrase: "No hay modo en que pueda hacerlo, no puedo olvidarme de ti, no puedo acostumbrarme a no verte cada vez que repito el ciclo de conocerte y tener que despedirme mi amor se hace más fuerte. Es inevitable cualquier versión de ti amé a cada una de ellas."
    },
    {
        character: "Subaru Natsuki",
        anime: "Re:Zero",
        phrase: "Aunque tenga que morir mil veces, aunque tenga que sufrir una y otra vez, nunca me rendiré. Porque tú eres mi razón para seguir adelante, mi luz en la oscuridad. Te amo más que a mi propia vida."
    },
    {
        character: "Escanor",
        anime: "Nanatsu no Taizai",
        phrase: "No importa lo que pase, siempre voy a estar a tu lado. No importa lo que decidas, ni qué clase de pecados o actos hayas cometido. No olvides que desde el día que te conocí, siempre has tenido los ojos más tristes. Siempre serás mi único amor. "
    },
    {
        character: "Kakashi Hatake",
        anime: "Naruto",
        phrase: "Yo pienso en ti todo el día y cuando no estoy contigo, solo pienso en estar contigo. Cuando estás conmigo, me siento en paz con todo el mundo y sé que no le pediré a Dios nada, porque mientras estés tú en mi vida, tengo todo lo que siempre quise. Lo único que quiero hacer es pasar el resto de mi vida haciendo que tú seas tan feliz como me haces feliz, porque te amo."
    },
    {
        character: "Inuyasha",
        anime: "Inuyasha",
        phrase: "Yo jamás te abandonaría, Jamás te haria daño y jamas dejare de amarte."
    }
];

/*
INSTRUCCIONES PARA AGREGAR MÁS FRASES:
1. Agrega una nueva entrada al array 'phrases' siguiendo este formato:
   {
       character: "Nombre del Personaje",
       anime: "Nombre del Anime",
       phrase: "Tu mensaje de amor aquí"
   }

2. En el archivo index.html, agrega una nueva tarjeta de personaje:
   <div class="character-card" data-character="X">
       <div class="character-avatar">
           <h3>Nombre del Personaje</h3>
           <p>Nombre del Anime</p>
       </div>
   </div>
   (Reemplaza X con el número correcto: 3, 4, 5, etc.)

3. En el archivo styles.css, agrega estilos únicos para el personaje:
   .phrase-text.nombre-del-personaje {
       background: linear-gradient(135deg, rgba(R, G, B, 0.1), rgba(R, G, B, 0.1));
       border: 2px solid rgba(R, G, B, 0.3);
       animation: nombreDelPersonajeGlow 2.5s ease-in-out infinite;
   }

4. Agrega la animación correspondiente:
   @keyframes nombreDelPersonajeGlow {
       0%, 100% { box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3); }
       50% { box-shadow: 0 10px 30px rgba(R, G, B, 0.5); }
   }
*/

let currentPhraseIndex = 0;

// Función para el efecto de escritura
function typewriterEffect(element, text, speed = 50) {
    // Limpiar cualquier animación anterior
    element.textContent = '';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Función para mostrar la frase de un personaje
function showCharacterPhrase(characterIndex) {
    const phrase = phrases[characterIndex];
    
    // Ocultar sección de personajes
    charactersSection.style.display = 'none';
    
    // Actualizar información del personaje
    characterName.textContent = phrase.character;
    animeName.textContent = phrase.anime;
    
    // Limpiar texto anterior completamente
    phraseText.textContent = '';
    
    // Aplicar clase específica del personaje (convertir a minúsculas y reemplazar espacios con guiones)
    const characterClass = phrase.character.toLowerCase().replace(/\s+/g, '-');
    phraseText.className = `phrase-text ${characterClass}`;
    
    // Mostrar sección de frase
    phraseSection.classList.add('show');
    
    // Aplicar efecto de escritura con un pequeño delay para asegurar que el DOM esté listo
    setTimeout(() => {
        typewriterEffect(phraseText, phrase.phrase, 50);
    }, 300);
    
    // Crear corazones flotantes
    createFloatingHearts();
}

// Función para volver a la sección de personajes
function backToCharacters() {
    // Ocultar sección de frase
    phraseSection.classList.remove('show');
    
    // Limpiar texto
    phraseText.textContent = '';
    
    // Mostrar sección de personajes
    setTimeout(() => {
        charactersSection.style.display = 'flex';
    }, 300);
}

// Función para reproducir música de fondo (para uso futuro)
function playBackgroundMusic() {
    console.log('🎵 Música disponible para agregar');
}

// Función para crear corazones flotantes
function createFloatingHearts() {
    const hearts = ['💖', '💕', '💗', '💓', '💝'];
    
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.fontSize = '24px';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = '100vh';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            heart.style.animation = `float ${Math.random() * 3 + 3}s ease-in-out`;
            
            document.body.appendChild(heart);
            
            // Remover el corazón después de la animación
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 6000);
        }, i * 300);
    }
}

// Agregar animación CSS para los corazones
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Event listeners para las tarjetas de personajes
document.querySelectorAll('.character-card').forEach(card => {
    card.addEventListener('click', () => {
        const characterIndex = parseInt(card.getAttribute('data-character'));
        showCharacterPhrase(characterIndex);
    });
});

// Event listener para el botón volver
backBtn.addEventListener('click', () => {
    backToCharacters();
});

// Verificar cuando la página cargue
window.addEventListener('load', () => {
    console.log('🚀 Página cargada');
});

// Función para reiniciar la experiencia
function restartExperience() {
    backToCharacters();
    createFloatingHearts();
}

// Agregar evento de doble clic para reiniciar
document.addEventListener('dblclick', restartExperience);

// Mostrar instrucciones en consola
console.log('💖 Regalo de Amor - Escanor y Meliodas');
console.log('💡 Doble clic para reiniciar la experiencia'); 