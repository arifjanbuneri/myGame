let guessNumber = Math.floor(Math.random() * 100) + 1;

function checkGuess() {
    let guess = Number(document.getElementById("guessInput").value);
    let message = document.getElementById("message");

    if (guess === guessNumber) {
        message.innerHTML = "🎉 Congratulations! Correct number!";
        message.style.color = "lightgreen";
    } 
    else if (guess > guessNumber) {
        message.innerHTML = "📈 Too High!";
        message.style.color = "orange";
    } 
    else {
        message.innerHTML = "📉 Too Low!";
        message.style.color = "yellow";
    }
}