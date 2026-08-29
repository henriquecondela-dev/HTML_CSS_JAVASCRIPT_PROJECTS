//Elementos do DOM
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answerContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
    {
        question: "Qual e a capital de Mocambique?",
        answers: [
            { text: "Maputo", correct: true },
            { text: "Inhambane", correct: false },
            { text: "Sofala", correct: false },
            { text: "Cabo Delgado", correct: false }
        ]
    },
    {
        question: "Quantas provincias Mocambique tem?",
        answers: [
            { text: "14", correct: false },
            { text: "12", correct: false },
            { text: "10", correct: false },
            { text: "11", correct: true }
        ]
    }, {
        question: "O dia da Mulher Mocambicana e?",
        answers: [
            { text: "7 de Abril", correct: true },
            { text: "7 de Agosto", correct: false },
            { text: "1 de Junho", correct: false },
            { text: "25 de Setembro", correct: false }
        ]
    },
    {
        question: "Qual o mes com 28 dias no ano?",
        answers: [
            { text: "Fevereiro", correct: true },
            { text: "Dezembro", correct: false },
            { text: "Janeiro", correct: false },
            { text: "Julho", correct: false }
        ]
    },
    {
        question: "Quem foi o primeiro presidente de Mocambique?",
        answers: [
            { text: "Felipe Nyusi", correct: false },
            { text: "Samora Maciel", correct: false },
            { text: "Donald Trump", correct: false },
            { text: "Samora Machel", correct: true }
        ]
    }
];

//variaveis de estado
let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;

totalQuestionSpan.textContent = quizQuestions.length
maxScoreSpan.textContent = quizQuestions.length;

//Escutadores de eventos

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);


function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    answerDisabled = false;
    scoreSpan.textContent = score;
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}

function showQuestion() {
    answerDisabled = false;
    const currentQuestion = quizQuestions[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    const progressPercent = (currentQuestionIndex / quizQuestions.length * 100);
    progressBar.style.width = progressPercent + "%";

    questionText.textContent = currentQuestion.question;

    answerContainer.innerHTML=""; //garante que quando for chamando o metodo nao duplique os buttons
    currentQuestion.answers.forEach(answer=>{
        const button= document.createElement("button");
        button.textContent=answer.text;
        button.classList.add("answer-btn");

        button.dataset.correct=answer.correct;
        button.addEventListener("click",selectAnswer);
        answerContainer.appendChild(button);
    })
}
function selectAnswer(event){
    if(answerDisabled) return;
    answerDisabled=true;
    const selectedButton=event.target;
    //console.log(selectedButton);
    const isCorrect= selectedButton.dataset.correct === "true";

    Array.from(answerContainer.children).forEach((button)=>{
        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }else if(button===selectedButton) {
            button.classList.add("incorrect")
        }
    });
    if(isCorrect){
        score++;
        scoreSpan.textContent=score;
        
    }
    setTimeout(()=>{
        currentQuestionIndex++;
        
        //verificando se existem mais questoes 
        if(currentQuestionIndex < quizQuestions.length){
            showQuestion();
        }else{
            showResults();
        }
    },1000)
}
function showResults(){
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    finalScoreSpan.textContent=score;
    const percentage =(score /quizQuestions.length *100);
    if(percentage===100){
        resultMessage.textContent="Perfect! you are're really good!";
    }else if(percentage>=80){
        resultMessage.textContent="great job! you are stuff!";
    }else if(percentage>=60){
        resultMessage.textContent="Good effort! Keep learning!";
    }else if(percentage>=40){
        resultMessage.textContent="Not bad! Try it again to improve";
    }else{
        resultMessage.textContent="keep studying! you'll get better!";
    }
}
function restartQuiz() {
    resultScreen.classList.remove("active");
    //quizScreen.classList.add("active");
    startQuiz();
}