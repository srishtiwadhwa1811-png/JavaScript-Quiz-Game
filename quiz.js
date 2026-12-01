
const quizQuestions = [
    {
        question: "What is the full form of HTML?",
        answer: "HyperText Markup Language"
    },
    {
        question: "What is the capital of India?",
        answer: "New Delhi"
    },
    {
        question: "What is 6 + 4?",
        answer: "10"
    },
    {
        question: "What is the speed of light?",
        answer: "3*10^8"
    },
    {
        question: "Which language is used for web development?",
        answer: "JavaScript"
    }
];

console.log(quizQuestions);

function runQuiz() {

    console.log("Welcome to the JavaScript Quiz!");

    let score = 0;

    console.log("Initial Score:", score);

    // Loop through questions
    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(quizQuestions[i].question);

        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        if (userAnswer.trim().toLowerCase() === quizQuestions[i].answer.toLowerCase()) {
            alert("Correct Answer!");
            score++;
        } else {
            alert("Wrong Answer!");
        }
    }

    console.log("Final Score:", score);

    alert("Your final score is: " + score + "/5");
}

runQuiz();
