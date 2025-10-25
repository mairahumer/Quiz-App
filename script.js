
const quizData = [

  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    correct: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Computer Style Sheets"],
    correct: "Cascading Style Sheets"
  },
  {
    question: "Which HTML element is used to define important text?",
    options: ["<strong>", "<important>", "<b>", "<em>"],
    correct: "<strong>"
  },
  {
  question: "Which HTML attribute is used to specify an alternate text for an image, if the image cannot be displayed?",
  options: ["alt", "title", "src", "href"],
  correct: "alt"
},
{
  question: "What is the purpose of the CSS `z-index` property?",
  options: ["To change the font size", "To set the stacking order of positioned elements", "To set the background color", "To change the width of an element"],
  correct: "To set the stacking order of positioned elements"
},
{
  question: "Which JavaScript method is used to convert a JSON string into a JavaScript object?",
  options: ["JSON.parse()", "JSON.stringify()", "JSON.toObject()", "JSON.convert()"],
  correct: "JSON.parse()"
},
{
  question: "In responsive web design, which CSS unit is relative to the viewport width?",
  options: ["px", "em", "vw", "%"],
  correct: "vw"
},
{
  question: "Which HTML5 element is used to embed video content?",
  options: ["<video>", "<movie>", "<media>", "<clip>"],
  correct: "<video>"
},
{
  question: "What does the HTTP status code 404 mean?",
  options: ["Server error", "Unauthorized access", "Resource not found", "Request accepted"],
  correct: "Resource not found"
},
{
  question: "Which of the following is a JavaScript framework primarily used for building full-stack web applications?",
  options: ["Bootstrap", "jQuery", "Laravel", "Node.js"],
  correct: "Node.js"
},
{
  question: "What does HTML stand for?",
  options: ["Hyper Text Markup Language", "High Text Markup Language", "Hyperlinks and Text Marking Language", "Home Tool Markup Language"],
  correct: "Hyper Text Markup Language"
},
{
  question: "Which technology is primarily used for styling web pages?",
  options: ["HTML", "JavaScript", "CSS", "Python"],
  correct: "CSS"
},
{
  question: "What is the purpose of the `<script>` tag in HTML?",
  options: ["To link an external CSS file", "To insert an image", "To include JavaScript code", "To define a table"],
  correct: "To include JavaScript code"
},
{
  question: "Which HTTP method is usually used to retrieve data from a server?",
  options: ["POST", "PUT", "GET", "DELETE"],
  correct: "GET"
},
{
  question: "In CSS, which property is used to change the font size of text?",
  options: ["text-size", "font-size", "font-style", "text-style"],
  correct: "font-size"
},
{
  question: "Which of the following is a front-end JavaScript library for building user interfaces?",
  options: ["Django", "React.js", "Laravel", "Rails"],
  correct: "React.js"
},
{
  question: "Which element is used in HTML to create a link to another page or resource?",
  options: ["<link>", "<a>", "<href>", "<url>"],
  correct: "<a>"
},
{
  question: "What does the acronym REST stand for in web development?",
  options: ["Rapid Event State Transfer", "Representational State Transfer", "Request Event Service Transfer", "Remote Execution State Transfer"],
  correct: "Representational State Transfer"
},
{
  question: "Which CSS layout technique allows you to align items both horizontally and vertically in a container?",
  options: ["float", "grid", "flexbox", "table-layout"],
  correct: "flexbox"
},
{
  question: "Which tag is used to define the header section of a webpage, often containing nav links or branding?",
  options: ["<section>", "<header>", "<nav>", "<top>"],
  correct: "<header>"
}


];

let currentQuiz = 0;
let score = 0;

const questionEl = document.getElementById('question');
const optionsContainer = document.getElementById('options-container');
const progressEl = document.getElementById('progress');
const nextBtn = document.getElementById('next-btn');
const resultContainer = document.getElementById('result-container');
const scoreEl = document.getElementById('score');
const totalEl = document.getElementById('total');
const restartBtn = document.getElementById('restart-btn');

function loadQuiz() {
  clearOptions();
  const currentData = quizData[currentQuiz];
  questionEl.innerText = currentData.question;
  progressEl.innerText = `Question ${currentQuiz + 1} of ${quizData.length}`;
  
  currentData.options.forEach(option => {
    const button = document.createElement('button');
    button.innerText = option;
    button.classList.add('option-btn');
    button.addEventListener('click', () => selectOption(button, currentData.correct));
    optionsContainer.appendChild(button);
  });
}

function clearOptions() {
  optionsContainer.innerHTML = '';
}

function selectOption(button, correctAnswer) {
  const userAnswer = button.innerText;
  const allButtons = optionsContainer.querySelectorAll('button');
  allButtons.forEach(btn => btn.disabled = true);

  if (userAnswer === correctAnswer) {
    button.classList.add('correct');
    score++;
  } else {
    button.classList.add('wrong');
    allButtons.forEach(btn => {
      if (btn.innerText === correctAnswer) {
        btn.classList.add('correct');
      }
    });
  }
  nextBtn.classList.remove('hide');
}

nextBtn.addEventListener('click', () => {
  currentQuiz++;
  if (currentQuiz < quizData.length) {
    nextBtn.classList.add('hide');
    loadQuiz();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById('quiz-header').style.display = 'none';
  optionsContainer.style.display = 'none';
  nextBtn.style.display = 'none';
  resultContainer.classList.remove('hide');
  scoreEl.innerText = score;
  totalEl.innerText = quizData.length;
}

restartBtn.addEventListener('click', () => {
  currentQuiz = 0;
  score = 0;
  document.getElementById('quiz-header').style.display = '';
  optionsContainer.style.display = '';
  resultContainer.classList.add('hide');
  nextBtn.classList.add('hide');
  loadQuiz();
});

loadQuiz();



