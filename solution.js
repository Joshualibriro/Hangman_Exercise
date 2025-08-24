import promp from "./promp.js";
import data from "./data.js";

const word = data[Math.floor(Math.random() * data.length)];

const HANGMAN_STAGES = [
    "",
    "H",
    "HA",
    "HAN",
    "HANG",
    "HANGM",
    "HANGMA", 
    "HANGMAN" 
];

const MAX_ATTEMPTS = 7;

async function runGame(attempts = 0) {
    if (attempts === MAX_ATTEMPTS - 1) {
        console.log(`\nLast chance! Hint: ${word.hint || "No hint available"}`);
    }
    if (attempts > 0) {
        console.log(`Wrong guesses so far: ${HANGMAN_STAGES[attempts]}`);
    }

    const answer = await promp(`${word.question} `);

    if (answer.toLowerCase() !== word.word.toLowerCase()) {
        attempts++;
        
        if (attempts >= MAX_ATTEMPTS) {
            console.log(`\n${HANGMAN_STAGES[MAX_ATTEMPTS]}`);
            console.log(`Game Over! The correct word was: ${word.word.toUpperCase()}`);
            return;
        }

        console.log("Incorrect guess!");
        return runGame(attempts);
    } else {
        console.log("Congratulations! You've guessed the word correctly.");
        return;
    }
}

runGame();