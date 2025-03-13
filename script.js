
const questions = [
    { question: "You feel drained after social gatherings, even if you enjoy them?", isTrue: true },
    { question: "You prefer 1-on-1 conversations or small groups over larger group discussions?", isTrue: true },
    { question: "You typically think carefully before speaking or responding?", isTrue: true },
    { question: "You do your best work when you are alone or in a quiet environment?", isTrue: true },
    { question: "If you have free time, you are more inclined to stay in with a book or a solo hobby than go out?", isTrue: true },
    { question: "You find loud or busy settings distracting and often need breaks from them?", isTrue: true },
    { question: "You rather express your ideas in writing than speak up spontaneously in a group?", isTrue: true },
    { question: "You enjoy deep, meaningful discussions far more than small talk?", isTrue: true }
];

let currentQuestionIndex = 0;
let trueCount = 0;
let falseCount = 0;

function loadQuestion() {
    const quizDiv = document.getElementById("quiz");
    quizDiv.innerHTML = "";
    const q = questions[currentQuestionIndex];

    const questionElem = document.createElement("h2");
    questionElem.textContent = q.question;
    quizDiv.appendChild(questionElem);

    ["True", "False"].forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.onclick = () => selectAnswer(index === 0);
        quizDiv.appendChild(button);
    });
}

function selectAnswer(userAnswer) {
    if (userAnswer === questions[currentQuestionIndex].isTrue) {
        trueCount++;
    } else {
        falseCount++;
    }

    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        document.getElementById("quiz").style.display = "none";
        document.getElementById("submit-btn").style.display = "block";
    }
}

document.getElementById("submit-btn").onclick = function () {
    let resultText = "";

    if (trueCount >= 5) {
        resultText = "You are an Introvert!";
    } else if (falseCount >= 5) {
        resultText = "You are an Extrovert!";
    } else {
        resultText = "You are an Ambivert!";
    }

    alert(resultText);
};

loadQuestion();
