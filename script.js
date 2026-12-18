
// Récupération des éléments HTML
const choices = document.querySelectorAll(".choice");

const playerChoice = document.getElementById("player-choice");
const computerChoice = document.getElementById("computer-choice");

const result = document.getElementById("result");

const playerScore = document.getElementById("player-score");
const computerScore = document.getElementById("computer-score");

const resetBtn = document.getElementById("reset-btn");

// Initialisation des scores
let scorePlayer = 0;
let scoreComputer = 0;

// Les choix possibles
const options = ["pierre", "feuille", "ciseaux"];

// Correspondance des choix avec les emojis
const emojis = {
    pierre: "✊",
    feuille: "📄",
    ciseaux: "✂️"
};

// Fonction principale du jeu
function playGame(userChoice) {

    // Choix aléatoire de l'ordinateur
    const randomIndex = Math.floor(Math.random() * 3);
    const computerSelection = options[randomIndex];

    // Affichage des choix
    playerChoice.textContent = emojis[userChoice];
    computerChoice.textContent = emojis[computerSelection];

    // Détermination du gagnant
    if (userChoice === computerSelection) {

        result.textContent = "Égalité ! 🤝";

    } else if (
        (userChoice === "pierre" && computerSelection === "ciseaux") ||
        (userChoice === "feuille" && computerSelection === "pierre") ||
        (userChoice === "ciseaux" && computerSelection === "feuille")
    ) {

        result.textContent = "Bravo ! Vous avez gagné 🎉";
        scorePlayer++;

    } else {

        result.textContent = "Dommage ! Vous avez perdu 😢";
        scoreComputer++;

    }

    // Mise à jour des scores
    playerScore.textContent = scorePlayer;
    computerScore.textContent = scoreComputer;
}

// Événements des boutons
choices.forEach(function(button) {

    button.addEventListener("click", function() {

        const userChoice = button.dataset.choice;

        playGame(userChoice);

    });

});

// Réinitialisation du jeu
resetBtn.addEventListener("click", function() {

    scorePlayer = 0;
    scoreComputer = 0;

    playerScore.textContent = 0;
    computerScore.textContent = 0;

    playerChoice.textContent = "❔";
    computerChoice.textContent = "❔";

    result.textContent = "À vous de jouer !";

});
