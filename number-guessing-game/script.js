let randomNumber = Math.floor(Math.random() * 101);
let userGuess = [];
let remainingGuess = 10;

let gnum = document.getElementById("gnum");
let form = document.getElementById("Form");
let chances = document.getElementById("chances");
let resultMessage = document.getElementById("resultMessage");
let previousGuess = document.getElementById("previousGuess");
let rBtn = document.getElementById("newgame");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    let guess = Number(gnum.value);

    // Input validation
    if (guess < 0 || guess > 100 || isNaN(guess)) {
        resultMessage.textContent = "Please enter a number between 0 and 100";
        resultMessage.className = "game-over"; // show in red
        return;
    }

    // Store guess and update remaining chances
    userGuess.push(guess);
    remainingGuess -= 1;

    chances.textContent = `You have ${remainingGuess} guesses remaining`;
    previousGuess.textContent = `Your guesses: ${userGuess.join(", ")}`;
    gnum.value = "";

    // Reset previous feedback classes
    resultMessage.className = "";

    // Check guess
    if (guess === randomNumber) {
        resultMessage.textContent = "🎉 Correct! You guessed it!";
        resultMessage.classList.add("correct");
        gnum.disabled = true;
        form.querySelector("button").disabled = true;
    } 
    else if (guess < randomNumber) {
        resultMessage.textContent = "⬆️ Too low! Try again.";
        resultMessage.classList.add("too-low");

        // Shake input for wrong guess
        gnum.classList.remove("shake");
        gnum.classList.add("shake");
        setTimeout(() => gnum.classList.remove("shake"), 300);
    } 
    else if (guess > randomNumber) {
        resultMessage.textContent = "⬇️ Too high! Try again.";
        resultMessage.classList.add("too-high");

        // Shake input for wrong guess
        gnum.classList.remove("shake");
        gnum.classList.add("shake");
        setTimeout(() => gnum.classList.remove("shake"), 300);
    }

    // Game over check
    if (remainingGuess === 0 && guess !== randomNumber) {
        resultMessage.textContent = `❌ Game Over! The number was ${randomNumber}`;
        resultMessage.classList.add("game-over");
        gnum.disabled = true;
        form.querySelector("button").disabled = true;
    }
});

// New Game Button
rBtn.addEventListener("click", () => {
    randomNumber = Math.floor(Math.random() * 101);
    userGuess = [];
    remainingGuess = 10;

    chances.textContent = `You have ${remainingGuess} guesses remaining`;
    previousGuess.textContent = "Your guesses:";
    resultMessage.textContent = "";
    resultMessage.className = "";

    gnum.disabled = false;
    form.querySelector("button").disabled = false;
    gnum.value = "";

    console.log("New game started! Random number:", randomNumber); // optional for testing
});
