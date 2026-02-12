console.log("This Is Number Guesing Game Are You Play?");


const randomNumber = Math.floor(Math.random() * 10) + 1;


console.log("System ne ye number chuna hai: " + randomNumber);

const maxAttempts = 3;
let win = false;

for (let i = 1; i <= maxAttempts; i++) {
    let guess = prompt("Guess a number (1-10). Attempt " + i);
    
    if (Number(guess) === randomNumber) {
        alert("Success!");
        win = true;
        break;
    } else {
        if (i < maxAttempts) alert("Wrong! Try again.");
    }
}

if (!win) alert("Game Over! Number was " + randomNumber);



