let drawnNumbers = [];
let maxNumber = 10;
let secretNumber = generateRandomNumber();
let attempts = 1;

function displayTextOnScreen(selector, text) {
    const element = document.querySelector(selector);
    element.innerHTML = text;

    if ('speechSynthesis' in window) {
        const speech = new SpeechSynthesisUtterance(text.replace(/<[^>]*>/g, ''));
        speech.lang = 'pt-BR';
        speech.rate = 1.2;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(speech);
    } else {
        console.log('Web Speech API não suportada neste navegador.');
    }
}

function displayInitialMessage() {
    displayTextOnScreen('h1', 'Jogo do número secreto');
    displayTextOnScreen('p', 'Escolha um número entre 1 e 10');
}

displayInitialMessage();

function checkGuess() {
    const guess = Number(document.querySelector('input').value);

    if (!guess) {
        displayTextOnScreen('p', 'Digite um número para começar');
        return;
    }

    if (guess === secretNumber) {
        displayTextOnScreen('h1', 'Acertou');
        const attemptWord = attempts > 1 ? 'tentativas' : 'tentativa';
        const attemptMessage = `Você descobriu o número secreto com ${attempts} ${attemptWord}`;
        displayTextOnScreen('p', attemptMessage);
        document.getElementById('restart').removeAttribute('disabled');
        return;
    }

    if (guess > secretNumber) {
        displayTextOnScreen('p', 'O número secreto é menor');
    } else {
        displayTextOnScreen('p', 'O número secreto é maior');
    }

    clearInput();
    attempts++;
}

function generateRandomNumber() {
    const selectedNumber = parseInt(Math.random() * maxNumber + 1);
    const drawnNumbersAmount = drawnNumbers.length;

    if (drawnNumbersAmount === maxNumber) {
        drawnNumbers = [];
    }

    if (drawnNumbers.includes(selectedNumber)) {
        return generateRandomNumber();
    }

    drawnNumbers.push(selectedNumber);
    return selectedNumber;
}

function clearInput() {
    const guessInput = document.querySelector('input');
    guessInput.value = '';
    guessInput.focus();
}

function restartGame() {
    secretNumber = generateRandomNumber();
    clearInput();
    attempts = 1;
    displayInitialMessage();
    document.getElementById('restart').setAttribute('disabled', true);
}
