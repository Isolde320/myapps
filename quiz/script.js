// 題庫資料結構設計
const quizData = [
    {
        question: "下列哪一個 HTML 標籤用於建立超連結？",
        options: ["<link>", "<a>", "<href>", "<nav>"],
        correct: 1 // 陣列索引，代表 <a>
    },
    {
        question: "在 CSS 中，想要讓文字變粗應該使用哪一個屬性？",
        options: ["font-style", "text-transform", "font-weight", "text-style"],
        correct: 2 // 代表 font-weight
    },
    {
        question: "下列哪一個 JavaScript 方法可以用來在主控台 (Console) 列印訊息？",
        options: ["console.print()", "console.log()", "window.alert()", "document.write()"],
        correct: 1 // 代表 console.log()
    }
];

let currentQuestionIndex = 0;
let score = 0;

const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressDisplay = document.getElementById('progress');
const scoreDisplay = document.getElementById('score');
const retryBtn = document.getElementById('retry-btn');

function loadQuestion() {
    // 清空先前的選項
    optionsContainer.innerHTML = '';
    
    // 更新進度條文字
    progressDisplay.textContent = `問題 ${currentQuestionIndex + 1} / ${quizData.length}`;
    
    // 載入題目文字
    const currentQuiz = quizData[currentQuestionIndex];
    questionText.textContent = currentQuiz.question;
    
    // 動態渲染選項按鈕
    currentQuiz.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add(
            'w-full', 'text-left', 'bg-gray-50', 'hover:bg-amber-100', 'active:bg-amber-200',
            'border', 'border-gray-200', 'hover:border-amber-300', 'rounded-xl', 
            'py-3.5', 'px-5', 'transition-all', 'font-medium'
        );
        button.addEventListener('click', () => handleAnswer(index));
        optionsContainer.appendChild(button);
    });
}

function handleAnswer(selectedIndex) {
    const currentQuiz = quizData[currentQuestionIndex];
    
    // 檢查答案是否正確
    if (selectedIndex === currentQuiz.correct) {
        score += Math.round(100 / quizData.length); // 依題目數量均分分數
    }
    
    // 進入下一題
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    scoreDisplay.textContent = score > 100 ? 100 : score; // 防呆確保最高100分
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.classList.add('hidden');
    quizContainer.classList.remove('hidden');
    loadQuestion();
}

retryBtn.addEventListener('click', restartQuiz);

// 網頁載入時初始化
loadQuestion();