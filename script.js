const questions = [
    {
        question: "Which language runs in a browser?",
        answers: ["Python", "Java", "JavaScript", "C++"],
        correct: "JavaScript"
    },
    {
        question: "What does CSS stand for?",
        answers: [
            "Computer Style Sheets",
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        correct: "Cascading Style Sheets"
    },
    {
        question: "Which HTML tag is used for JavaScript?",
        answers: ["<js>", "<javascript>", "<script>", "<code>"],
        correct: "<script>"
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
    const q = questions[currentQuestion];

    questionEl.textContent = q.question;
    answersEl.innerHTML = "";

    q.answers.forEach(answer => {
        const btn = document.createElement("button");
        btn.textContent = answer;

        btn.onclick = () => {
            if (answer === q.correct) {
                score++;
            }

            Array.from(answersEl.children).forEach(b => {
                b.disabled = true;
            });
        };

        answersEl.appendChild(btn);
    });
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        document.getElementById("quiz").classList.add("hidden");
        document.getElementById("result").classList.remove("hidden");
        document.getElementById("score").textContent =
            `${score}/${questions.length}`;
    }
});

loadQuestion();

/* API Fetch */

async function getJoke() {
    try {
        const response = await fetch(
            "https://official-joke-api.appspot.com/random_joke"
        );

        const data = await response.json();

        document.getElementById("joke").innerHTML =
            `<strong>${data.setup}</strong><br>${data.punchline}`;
    } catch (error) {
        document.getElementById("joke").textContent =
            "Failed to fetch joke.";
    }
}