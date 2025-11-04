const questions=[
    {
        question:" Statistics mainly deals with:",
        answers: [
            {text:"Collection and interpretation of data",correct:true},
             {text:"Playing games",correct:false},
             {text:"Only maths coding",correct:false},
             {text:"Only science subjects",correct:false},
        ]
    },
     {
        question:"Which one is an example of quantitative data?",
        answers: [
            {text:"Color of cars",correct:false},
             {text:"Temperature of a city",correct:true},
             {text:"Names of students",correct:false},
             {text:"Type of animals",correct:false},
        ]
    },
     {
        question:" Probability value always lies between:",
        answers: [
            {text:"1 to 100",correct:false,},
             {text:"0 to 1",correct:true},
             {text:"-1 to 1",correct:false},
             {text:"10 to 20",correct:false},
        ]
    },
     {
        question:"If a coin is tossed once, the sample space is:",
        answers: [
            {text:"{1, 2, 3}",correct:false},
             {text:"{Heads, Tails}",correct:true},
             {text:"{Sun, Moon}",correct:false},
             {text:"{a, b, c}",correct:false},
        ]
    },
    {
        question:"A bar graph is used to represent:",
        answers: [
             {text:"Temperature only",correct:false},
             {text:"Length only",correct:false},
             {text:"Time only",correct:false},
             {text:"Categorical data",correct:true},
        ]
    },
    {
        question:" Which symbol is used for population mean?",
        answers: [
            {text:"x̄ (x – bar)",correct:false},
             {text:"µ (mu)",correct:true},
             {text:"Σ (sigma)",correct:false},
             {text:"π (pi)",correct:false},
        ]
    },
    {
        question:"7. What is the probability of getting an even number when rolling a fair die?",
        answers: [
            {text:"1/6",correct:false},
             {text:"1/2",correct:true},
             {text:"{2/3}",correct:false},
             {text:"1",correct:false},
        ]
    },
     {
        question:"8. Which measure tells the 'middle' of the data?",
        answers: [
            {text:"Mean",correct:false},
             {text:"Mode",correct:false},
             {text:"Median",correct:true},
             {text:"None",correct:false},
        ]
    }
    ,
     {
        question:"9. Variance measures:",
        answers: [
            {text:"How many numbers are there",correct:false},
             {text:"The biggest value",correct:false},
             {text:"The smallest value}",correct:false},
             {text:"How spread out the data is",correct:true},
        ]
    },
     {
        question:"A mutually exclusive event means:",
        answers: [
             {text:"Events are dependent",correct:false},
             {text:"Both events can happen together",correct:false},
             {text:"Events cannot happen at same time",correct:true},
             {text:"Events are dependent",correct:false},
        ]
    }
    

];
const questionElement=document.getElementById("question");
const answerButton=document.getElementById("answer-btn");
const nextButton=document.getElementById("next-btn");

let currentQuestionIndex=0;
let score=0;

function startQuiz(){
  currentQuestionIndex=0;
  score=0;
  nextButton.innerHTML="Next";
  showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];   
    let questionNo = currentQuestionIndex + 1;               
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer =>{
        const button=document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        answerButton.appendChild(button);
        if(answer.correct){
          button.dataset.correct=answer.correct;
        }  
        button.addEventListener("click",selectAnswer)
    });  
}
function resetState(){
    nextButton.style.display="none";
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild)
    }
}
function selectAnswer(e){
    const selectedBtn=e.target;
    const isCorrect=selectedBtn.dataset.correct==="true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("incorrect");

    }
    Array.from(answerButton.children).forEach(button=>{
        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }
        button.disabled=true;

    });
    nextButton.style.display="block";

}
function showScore(){
    resetState();
    questionElement.innerHTML=`You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML="Test Your Self Again";
     nextButton.style.display="block";
}
function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex< questions.length){
        showQuestion();
    }
    else{
        showScore();
    }
}
nextButton.addEventListener("click",()=>{
if(currentQuestionIndex < questions.length){
    handleNextButton();
}
else{
        startQuiz(); // restart quiz
    }
});
startQuiz();
