/* ==========================================
   EX.PLORA | JAVASCRIPT
========================================== */


/* ==========================================
   1. PANTALLA DE BIENVENIDA
========================================== */

const introScreen = document.getElementById("introScreen");
const mainPortfolio = document.getElementById("mainPortfolio");
const startExploration = document.getElementById("startExploration");

if (startExploration && introScreen && mainPortfolio) {
    startExploration.addEventListener("click", function () {
        introScreen.style.transition = "opacity 0.8s ease";
        introScreen.style.opacity = "0";

        setTimeout(function () {
            introScreen.style.display = "none";
            mainPortfolio.style.display = "block";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }, 800);
    });
}


/* ==========================================
   2. MENÚ PARA CELULARES
========================================== */

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
        nav.classList.toggle("active");
    });

    nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            nav.classList.remove("active");
        });
    });
}


/* ==========================================
   3. PERFILES DE LOS ESTUDIANTES
========================================== */

const profileModal = document.getElementById("profileModal");
const profileTitle = document.getElementById("profileTitle");
const profileBody = document.getElementById("profileBody");

const profiles = {
    gastronomia: {
        title: "Perfil de Gastronomía",
        content: `
            <h3>Estudiante de Gastronomía</h3>

            <img src="img/gastronomia.jpg"
                 alt="Estudiante de Gastronomía"
                 class="foto-estudiante">

            <p>
                En este espacio se presentará información
                personal y académica del estudiante.
            </p>

            <p><strong>Nombre:</strong> EDWARD CASTRO VEGA</p>
            <p><strong>Carrera:</strong> Gastronomía</p>
            <p><strong>Intereses:</strong> Me interesa la creatividad culinaria, la preparación de nuevos platillos y la exploración de medios de difusión </p>
            <p><strong>Objetivo:</strong> Convertirme en un profesional de la gastronomía, desarrollar mis habilidades culinarias para crear propuestas innovadoras</p>
        `
    },

    psicologia: {
        title: "Perfil de Psicología",
        content: `
            <h3>Estudiante de Psicología</h3>

            <img src="img/psicologia.jpg"
                 alt="Estudiante de Psicología"
                 class="foto-estudiante">

            <p>
                En este espacio se presentará información
                personal y académica del estudiante.
            </p>

            <p><strong>Nombre:</strong> MILAGROS VILLARREAL ESPINOZA</p>
            <p><strong>Carrera:</strong> Psicología</p>
            <p><strong>Intereses:</strong> Comprender el comportamiento y las emociones humanas</p>
            <p><strong>Objetivo:</strong> Ayudar a las personas a mejorar su bienestar emocional</p>
        `
    }
};

function openProfile(type) {
    const profile = profiles[type];

    if (!profile || !profileModal || !profileTitle || !profileBody) return;

    profileTitle.textContent = profile.title;
    profileBody.innerHTML = profile.content;
    profileModal.classList.add("active");
}

function closeProfile() {
    if (profileModal) {
        profileModal.classList.remove("active");
    }
}


/* ==========================================
   4. FILTRO DE PROYECTOS
========================================== */

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const category = button.dataset.filter;

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        projectCards.forEach(function (card) {
            const cardCategory = card.dataset.category;

            if (category === "todos" || category === cardCategory) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});


/* ==========================================
   5. SISTEMA DE EXPERIENCIA Y NIVELES
========================================== */

let totalXP = Number(localStorage.getItem("exploraXP")) || 0;

let completedGames = JSON.parse(
    localStorage.getItem("exploraGames") || "[]"
);

const levels = [
    {
        name: "Explorador digital",
        min: 0,
        max: 200
    },
    {
        name: "Aprendiz tecnológico",
        min: 200,
        max: 500
    },
    {
        name: "Creador digital",
        min: 500,
        max: 900
    },
    {
        name: "Experto digital",
        min: 900,
        max: 1500
    },
    {
        name: "Maestro de la innovación",
        min: 1500,
        max: 1500
    }
];


function updateXP() {
    const xpValue = document.getElementById("xpValue");
    const levelName = document.getElementById("levelName");
    const xpProgress = document.getElementById("xpProgress");
    const nextLevel = document.getElementById("nextLevel");

    if (!xpValue || !levelName || !xpProgress || !nextLevel) {
        return;
    }

    xpValue.textContent = totalXP + " XP";

    let currentLevel = levels[0];

    for (let i = 0; i < levels.length; i++) {
        if (totalXP >= levels[i].min) {
            currentLevel = levels[i];
        }
    }

    levelName.textContent = currentLevel.name;

    if (currentLevel.name === "Maestro de la innovación") {
        xpProgress.style.width = "100%";
        nextLevel.textContent = "¡Has alcanzado el nivel máximo!";
    } else {
        const progress =
            ((totalXP - currentLevel.min) /
            (currentLevel.max - currentLevel.min)) * 100;

        xpProgress.style.width = Math.min(progress, 100) + "%";

        nextLevel.textContent =
            "Te faltan " +
            (currentLevel.max - totalXP) +
            " XP para el siguiente nivel.";
    }

    updateBadges();
}


function updateBadges() {
    const badgesContainer = document.getElementById("badges");

    if (!badgesContainer) return;

    const badges = [];

    if (completedGames.length >= 1) {
        badges.push("🏅 Primer desafío");
    }

    if (completedGames.length >= 2) {
        badges.push("🧠 Mente creativa");
    }

    if (completedGames.length >= 3) {
        badges.push("💻 Explorador tecnológico");
    }

    if (completedGames.length >= 5) {
        badges.push("🏆 Maestro digital");
    }

    badgesContainer.innerHTML = `
        <strong>Mis insignias:</strong>
        <p>${badges.length ? badges.join(" · ") : "Aún no tienes insignias. ¡Empieza a jugar!"}</p>
    `;
}


function awardXP(gameName, amount) {
    if (completedGames.includes(gameName)) {
        return false;
    }

    totalXP += amount;
    completedGames.push(gameName);

    localStorage.setItem("exploraXP", totalXP);
    localStorage.setItem("exploraGames", JSON.stringify(completedGames));

    updateXP();

    return true;
}


/* ==========================================
   6. PREGUNTAS DE LOS JUEGOS
========================================== */

const games = {
    desafio: {
        title: "Desafío digital",
        xp: 100,
        questions: [
            {
                question: "¿Qué herramienta permite crear diseños e infografías?",
                answers: ["Canva", "Calculadora", "Bloc de notas", "Reloj"],
                correct: 0
            },
            {
                question: "¿Qué debemos hacer antes de utilizar información de Internet en un trabajo?",
                answers: [
                    "Copiarla directamente",
                    "Verificar la fuente y citarla",
                    "Eliminar el nombre del autor",
                    "No revisar su contenido"
                ],
                correct: 1
            },
            {
                question: "¿Qué herramienta permite crear presentaciones?",
                answers: ["PowerPoint", "Paint", "Calculadora", "Grabadora"],
                correct: 0
            }
        ]
    },

    quiz: {
        title: "Quiz tecnológico",
        xp: 150,
        questions: [
            {
                question: "¿Qué significa proteger nuestros datos personales?",
                answers: [
                    "Compartir todas nuestras contraseñas",
                    "Evitar exponer información privada",
                    "Publicar nuestros documentos",
                    "Usar la misma contraseña en todo"
                ],
                correct: 1
            },
            {
                question: "¿Para qué sirve Google Forms?",
                answers: [
                    "Editar fotografías",
                    "Crear formularios y encuestas",
                    "Diseñar videojuegos",
                    "Editar videos"
                ],
                correct: 1
            },
            {
                question: "¿Qué herramienta ayuda a organizar referencias bibliográficas?",
                answers: ["Mendeley", "CapCut", "Paint", "Spotify"],
                correct: 0
            }
        ]
    },

    escape: {
        title: "Escape digital",
        xp: 200,
        questions: [
            {
                question: "Encuentras una noticia sorprendente en Internet. ¿Qué haces?",
                answers: [
                    "La compartes inmediatamente",
                    "Compruebas si procede de una fuente confiable",
                    "La modificas",
                    "Ignoras al autor"
                ],
                correct: 1
            },
            {
                question: "Necesitas encontrar artículos académicos. ¿Qué recurso puedes utilizar?",
                answers: [
                    "Google Scholar",
                    "Una red social de entretenimiento",
                    "Una aplicación de música",
                    "Un videojuego"
                ],
                correct: 0
            },
            {
                question: "¿Cuál es una buena práctica al utilizar inteligencia artificial?",
                answers: [
                    "Entregar cualquier respuesta sin revisarla",
                    "Verificar la información y reconocer su uso cuando corresponda",
                    "Inventar referencias",
                    "Copiar sin comprender"
                ],
                correct: 1
            }
        ]
    },

    relampago: {
        title: "Reto relámpago",
        xp: 100,
        questions: [
            {
                question: "¿Qué herramienta permite editar videos?",
                answers: ["CapCut", "Mendeley", "Google Scholar", "Google Forms"],
                correct: 0
            },
            {
                question: "¿Qué permite hacer Genially?",
                answers: [
                    "Crear contenidos interactivos",
                    "Realizar llamadas telefónicas",
                    "Guardar contraseñas",
                    "Calcular operaciones"
                ],
                correct: 0
            },
            {
                question: "¿Qué debes hacer para proteger una cuenta?",
                answers: [
                    "Compartir la contraseña",
                    "Utilizar una contraseña segura",
                    "Usar datos personales como contraseña",
                    "Desactivar todas las medidas de seguridad"
                ],
                correct: 1
            }
        ]
    },

    herramienta: {
        title: "Elige la herramienta",
        xp: 150,
        questions: [
            {
                question: "Necesitas diseñar una infografía para una exposición. ¿Qué herramienta elegirías?",
                answers: ["Canva", "CapCut", "Mendeley", "Google Forms"],
                correct: 0
            },
            {
                question: "Quieres organizar las fuentes bibliográficas de tu investigación. ¿Cuál utilizarías?",
                answers: ["Mendeley", "Canva", "CapCut", "Genially"],
                correct: 0
            },
            {
                question: "Necesitas recopilar respuestas mediante una encuesta. ¿Cuál es la mejor opción?",
                answers: ["Google Forms", "PowerPoint", "CapCut", "Paint"],
                correct: 0
            }
        ]
    }
};


/* ==========================================
   7. FUNCIONAMIENTO DE LOS JUEGOS
========================================== */

let currentGame = null;
let currentQuestion = 0;
let correctAnswers = 0;

const gameModal = document.getElementById("gameModal");
const gameContent = document.getElementById("gameContent");


function startGame(gameName) {
    if (!games[gameName] || !gameModal || !gameContent) return;

    if (completedGames.includes(gameName)) {
        alert("¡Ya completaste este desafío! Puedes jugar otro.");
        return;
    }

    currentGame = gameName;
    currentQuestion = 0;
    correctAnswers = 0;

    gameModal.classList.add("active");
    showQuestion();
}


function showQuestion() {
    const game = games[currentGame];
    const question = game.questions[currentQuestion];

    gameContent.innerHTML = `
        <span style="color:#8275d8;font-weight:bold;">
            ${game.title}
        </span>

        <h2 style="margin:15px 0;">
            Pregunta ${currentQuestion + 1}
            de ${game.questions.length}
        </h2>

        <p style="margin-bottom:20px;">
            ${question.question}
        </p>

        <div id="answerContainer"></div>
        <p id="gameFeedback" class="game-feedback"></p>
    `;

    const answerContainer = document.getElementById("answerContainer");

    question.answers.forEach(function (answer, index) {
        const button = document.createElement("button");

        button.className = "answer-option";
        button.textContent = answer;

        button.addEventListener("click", function () {
            checkAnswer(index);
        });

        answerContainer.appendChild(button);
    });
}


function checkAnswer(selected) {
    const question = games[currentGame].questions[currentQuestion];
    const feedback = document.getElementById("gameFeedback");
    const buttons = document.querySelectorAll(".answer-option");

    buttons.forEach(function (button) {
        button.disabled = true;
    });

    if (selected === question.correct) {
        correctAnswers++;
        feedback.textContent = "¡Excelente! Respuesta correcta. 🎉";
        feedback.style.color = "#27966b";
    } else {
        feedback.textContent =
            "¡Sigue aprendiendo! La respuesta correcta era: " +
            question.answers[question.correct];

        feedback.style.color = "#d46b78";
    }

    const nextButton = document.createElement("button");

    nextButton.className = "game-next";
    nextButton.textContent =
        currentQuestion === games[currentGame].questions.length - 1
            ? "FINALIZAR"
            : "SIGUIENTE →";

    nextButton.addEventListener("click", nextQuestion);
    gameContent.appendChild(nextButton);
}


function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < games[currentGame].questions.length) {
        showQuestion();
    } else {
        finishGame();
    }
}


/* ==========================================
   8. RESULTADOS Y RECOMPENSAS
========================================== */

function finishGame() {
    const game = games[currentGame];
    const totalQuestions = game.questions.length;
    const passed = correctAnswers >= 2;

    let message = "";
    let rewardMessage = "";

    if (passed) {
        const earned = awardXP(currentGame, game.xp);

        message = "¡Felicidades! Has superado el desafío. 🏆";

        if (earned) {
            rewardMessage = "Has ganado " + game.xp + " XP.";
        } else {
            rewardMessage = "Ya habías obtenido los puntos de este juego.";
        }
    } else {
        message = "¡Buen intento! Sigue practicando y vuelve a intentarlo.";
        rewardMessage =
            "Necesitas al menos 2 respuestas correctas para superar el desafío.";
    }

    gameContent.innerHTML = `
        <div style="text-align:center;">
            <div style="font-size:55px;">
                ${passed ? "🏆" : "💡"}
            </div>

            <h2 style="margin:15px 0;">
                ${passed ? "¡Desafío superado!" : "¡Sigue aprendiendo!"}
            </h2>

            <p>${message}</p>

            <h3 style="margin:20px 0;color:#8275d8;">
                ${correctAnswers} / ${totalQuestions} respuestas correctas
            </h3>

            <p>${rewardMessage}</p>

            <button class="game-next" onclick="closeGame()">
                CONTINUAR
            </button>
        </div>
    `;
}


function closeGame() {
    if (gameModal) {
        gameModal.classList.remove("active");
    }

    currentGame = null;
}


/* ==========================================
   9. CERRAR VENTANAS AL HACER CLIC FUERA
========================================== */

if (profileModal) {
    profileModal.addEventListener("click", function (event) {
        if (event.target === profileModal) {
            closeProfile();
        }
    });
}

if (gameModal) {
    gameModal.addEventListener("click", function (event) {
        if (event.target === gameModal) {
            closeGame();
        }
    });
}


/* ==========================================
   10. INICIAR SISTEMA
========================================== */

updateXP();

console.log("EX.PLORA está listo para comenzar.");