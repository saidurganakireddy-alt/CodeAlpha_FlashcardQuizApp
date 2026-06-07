let flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used for styling web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript makes web pages interactive."
    }
];

let currentIndex = 0;

function displayCard() {
    document.getElementById("question").innerText =
        flashcards[currentIndex].question;

    document.getElementById("answer").innerText =
        flashcards[currentIndex].answer;

    document.getElementById("answer").classList.add("hidden");
}

function showAnswer() {
    document.getElementById("answer").classList.remove("hidden");
}

function nextCard() {
    if (currentIndex < flashcards.length - 1) {
        currentIndex++;
    } else {
        currentIndex = 0;
    }

    displayCard();
}

function previousCard() {
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = flashcards.length - 1;
    }

    displayCard();
}

function addCard() {
    let question =
        document.getElementById("newQuestion").value;

    let answer =
        document.getElementById("newAnswer").value;

    if (question === "" || answer === "") {
        alert("Please fill both fields.");
        return;
    }

    flashcards.push({
        question: question,
        answer: answer
    });

    document.getElementById("newQuestion").value = "";
    document.getElementById("newAnswer").value = "";

    alert("Flashcard Added Successfully!");
}

function deleteCard() {

    if (flashcards.length === 1) {
        alert("At least one flashcard must remain.");
        return;
    }

    flashcards.splice(currentIndex, 1);

    if (currentIndex >= flashcards.length) {
        currentIndex = flashcards.length - 1;
    }

    displayCard();

    alert("Flashcard Deleted!");
}

displayCard();