const quiz = [
  {
    question: "HTML stand for",
    options: [
      "Hyper Text Markup Language",
      "HyperLink Text Markup language",
      "Home Tool Markup language",
    ],
    answer: "Hyper Text Markup Language",
  },
  { question: "Which tag is used to create a hyperlink in HTML?",options:["<link>","<a>","<href>","<hyperlink>"],
    answer:"<a>"},
    {question:"Which attribute is used to specify an image path in the <img> tag?",options:["link","href","path","src"],answer:"src"},
    {question:"Which property is used to change the background color in CSS?",options:["background-color","color","bgcolor","color"],answer:"background-color"},
{question:"How do you select an element with the class name “container” in CSS?",options:["container",".container","#container","*container"],answer:".container"},
  ];
  let index=0;
  let score=0;
  let time=30;
  let timer;
  const questionBox=document.getElementById("questionBox");
  const timerBox=document.getElementById("timer");
  const optionsBox=document.getElementById("options");
  const result=document.getElementById("result");
  const prevBtn=document.getElementById("prevBtn");
  const nextBtn=document.getElementById("nextBtn");
  const restartBtn=document.getElementById("restartBtn");


  function shuffle(array){
    return array.sort(()=>Math.random()-0.5);
  };
  let shuffleQuiz=shuffle([...quiz]);
  shuffleQuiz.forEach(q=>q.options=shuffle([...q.options]));

  function startTimer(){
    clearInterval(timer);
    time=30;
    timerBox.innerText=`Time:${time}s`;
    timer=setInterval(()=>{
        time--;
        timerBox.innerText=`Time:${time}s`;
        if(time<=0){
            clearInterval(timer);
            highlightAnswer();

        }
    },1000);
  }
function loadQuestion(){
    if(index<0)index=0;
    if(index>=shuffleQuiz.lenght) index=shuffleQuiz.length -1;

    startTimer();
    const current=shuffleQuiz[index];
    questionBox.innerHTML=`<h2>${current.question}</h2>`;
    optionsBox.innerHTML="";
    current.options.forEach(opt=>{
        const div=document.createElement("div");
        div.className="option";
        div.innerText=opt;
        div.addEventListener("click",()=>
         selectAnswer(div,current.answer));
        optionsBox.appendChild(div);
        
    });
    scoreBoard.innerText=`score:${score}`;
    result.innerText="";
}
function selectAnswer(div,correctAnswer){
    clearInterval(timer);
    const options=document.querySelectorAll(".option");
    options.forEach(o=>
        o.removeEventListener("click", selectAnswer)
    );
    if(div.innerText==correctAnswer){
        div.classList.add("correct");
        score++;
    }else{
        div.classList.add("wrong");
        highlightAnswer();
    }
    scoreBoard.innerText=`score:${score}`;
}
function highlightAnswer(){
    const current=shuffleQuiz[index];
    const options=document.querySelectorAll(".option");
    options.forEach(o=>{
    if(o.innerText===current.answer) o.classList.add("correct");
    });
}
nextBtn.addEventListener("click",()=>{
    index++;
    if(index<shuffleQuiz.length)
        loadQuestion();
    else showResult();
});
prevBtn.addEventListener("click",()=>{
    index--;
    if(index>=0) loadQuestion();
});
restartBtn.addEventListener("click",()=>{
    index--;
    if(index>0) loadQuestion();
});
restartBtn.addEventListener("click",()=>{
    index=0;
    score=0;
    shuffleQuiz=shuffle([...quiz]);
    shuffleQuiz.forEach(q=>q.options=shuffle([...q.options]));
    questionBox.style.box="block";
    optionsBox.style.display="block";
    timerBox.style.display = "block";
    scoreBoard.style.display = "block";
    loadQuestion();
});
function showResult(){
     questionBox.style.display = "none";
     optionsBox.style.display = "none";
     timerBox.style.display = "none";
     scoreBoard.style.display = "none";
     result.innerHTML=`your final score:${score} / ${shuffleQuiz.length}`;


}
loadQuestion();