const questionElement=document.getElementById("question");
const answerButton=document.getElementById("answer-btn");
const nextButton=document.getElementById("next-btn");
//initialize question number and score variable
let currentQuestionIndex=0;
let score=0;
//function 
function startQuiz(){
  currentQuestionIndex=0;
  score=0;
  nextButton.innerHTML="Next";
  showQuestion();
}
function showQuestion(){
    let currentQuestion=question[currentQuestionIndex];
    let questionNo=currentIndex + 1;
    questionElement.innerHTML=questionNo +". "+ currentQuestion.question;
     
    currentQuestion.answers.forEach(answer =>{
        const button=document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        answerButton.appendChild(button);
    });  
}
startQuiz();