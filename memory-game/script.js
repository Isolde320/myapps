const board = document.getElementById('game-board');
const restartBtn = document.getElementById('restart-btn');

// 8 種水果符號，每種重複兩次，共 16 張牌
const items = ['🍎', '🍌', '🍇', '🍉', '🍓', '🍒', '🍍', '🥑', '🍎', '🍌', '🍇', '🍉', '🍓', '🍒', '🍍', '🥑'];

let flippedCards = [];
let matchedCount = 0;
let canFlip = true;

// 洗牌演算法 (Fisher-Yates Shuffle)
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// 初始化遊戲
function initGame() {
    board.innerHTML = '';
    flippedCards = [];
    matchedCount = 0;
    canFlip = true;
    
    const shuffledItems = shuffle([...items]);

    shuffledItems.forEach((item, index) => {
        const card = document.createElement('div');
        card.classList.add('card', 'w-full', 'aspect-square', 'cursor-pointer');
        card.dataset.value = item;

        card.innerHTML = `
            <div class="card-inner w-full h-full relative border rounded-xl shadow-sm bg-emerald-600">
                <div class="card-front w-full h-full absolute inset-0 flex items-center justify-center rounded-xl text-white font-bold text-xl">?</div>
                <div class="card-back w-full h-full absolute inset-0 flex items-center justify-center bg-white rounded-xl text-3xl">${item}</div>
            </div>
        `;

        card.addEventListener('click', () => flipCard(card));
        board.appendChild(card);
    });
}

function flipCard(card) {
    // 防呆：如果不能翻牌、或是點到已經翻開/已配對的牌，則不執行
    if (!canFlip || card.classList.contains('flipped') || card.classList.contains('matched')) return;

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        checkMatch();
    }
}

function checkMatch() {
    canFlip = false;
    const [card1, card2] = flippedCards;

    if (card1.dataset.value === card2.dataset.value) {
        // 配對成功
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedCount += 2;
        flippedCards = [];
        canFlip = true;

        if (matchedCount === items.length) {
            setTimeout(() => alert('🎉 恭喜通關！太厲害了！'), 300);
        }
    } else {
        // 配對失敗，一秒後翻回去
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
            canFlip = true;
        }, 1000);
    }
}

restartBtn.addEventListener('click', initGame);

// 網頁載入時自動開始遊戲
initGame();