
const questions = [
    {
        q: "HTML stands for?",
        a: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Language",
            "Home Text Language"
        ],
        correct: 0
    },
    {
        q: "Which language is used for styling?",
        a: ["Python", "CSS", "Java", "C++"],
        correct: 1
    },
    {
        q: "Which language makes webpage interactive?",
        a: ["HTML", "CSS", "JavaScript", "SQL"],
        correct: 2
    },
    {
        q: "Which tag creates a paragraph?",
        a: ["<h1>", "<p>", "<div>", "<br>"],
        correct: 1
    },
    {
        q: "Which symbol is used for ID in CSS?",
        a: [".", "#", "*", "&"],
        correct: 1
    }
];

let current = 0;
let score = 0;

const question = document.getElementById("question");
const options = document.getElementById("options");
const next = document.getElementById("next");
const result = document.getElementById("result");

function loadQuestion() {

    let q = questions[current];

    question.innerText = q.q;
    options.innerHTML = "";
    next.disabled = true;

    q.a.forEach((answer, index) => {

        let btn = document.createElement("button");

        btn.innerText = answer;
        btn.className = "option";

        btn.onclick = () => checkAnswer(index);

        options.appendChild(btn);
    });
}

function checkAnswer(index) {

    let correct = questions[current].correct;
    let buttons = document.querySelectorAll(".option");

    buttons.forEach(btn => btn.disabled = true);

    if (index === correct) {
        buttons[index].classList.add("correct");
        score++;
    } else {
        buttons[index].classList.add("wrong");
        buttons[correct].classList.add("correct");
    }

    next.disabled = false;
}

next.onclick = function() {

    current++;

    if (current < questions.length) {
        loadQuestion();
    } else {
        question.innerText = "Quiz Completed!";
        options.innerHTML = "";
        next.style.display = "none";

        result.innerText =
            "Your Score: " + score + "/" + questions.length;
    }
};

loadQuestion();
