// Galaxy Typing Explorer Logic

// --- Constants & Data ---
const LEVELS = {
    1: { name: 'Home Row', chars: 'fj dksl a;', type: 'chars' },
    2: { name: 'Top Row', chars: 'qwertyuiop', type: 'chars' },
    3: { name: 'Bottom Row', chars: 'zxcvbnm', type: 'chars' },
    4: { name: 'Short Words', words: ['cat', 'dog', 'sun', 'star', 'moon', 'ship', 'play', 'fast', 'jump', 'blue', 'red', 'gold'], type: 'words' }
};

const KEYBOARD_LAYOUT = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
    ['SPACE']
];

// --- Game Logic Functions ---
function createInitialState() {
    return {
        screen: 'start',
        level: 1,
        score: 0,
        currentWord: '',
        currentIndex: 0,
        mistakes: 0,
        startTime: null,
        totalChars: 0,
        correctChars: 0
    };
}

function selectNextTarget(levelId) {
    const levelData = LEVELS[levelId];
    if (!levelData) {
        throw new Error('Invalid level');
    }
    
    if (levelData.type === 'chars') {
        const chars = levelData.chars.replace(/ /g, '');
        return chars[Math.floor(Math.random() * chars.length)];
    } else {
        return levelData.words[Math.floor(Math.random() * levelData.words.length)];
    }
}

function checkInput(pressedChar, targetChar) {
    return pressedChar.toLowerCase() === targetChar.toLowerCase();
}

function updateStateOnCorrectInput(state) {
    return {
        ...state,
        currentIndex: state.currentIndex + 1,
        correctChars: state.correctChars + 1,
        score: state.score + 10,
        totalChars: state.totalChars + 1
    };
}

function updateStateOnIncorrectInput(state) {
    return {
        ...state,
        mistakes: state.mistakes + 1,
        totalChars: state.totalChars + 1
    };
}

function isWordComplete(state) {
    return state.currentIndex >= state.currentWord.length;
}

function shouldFinishLevel(state) {
    return state.score >= 100;
}

function calculateStats(state, endTime) {
    const durationMinutes = (endTime - state.startTime) / 60000;
    const wpm = Math.round((state.correctChars / 5) / durationMinutes) || 0;
    const accuracy = Math.round((state.correctChars / state.totalChars) * 100) || 0;
    
    return { wpm, accuracy };
}

function startNewLevel(state, levelId) {
    return {
        ...state,
        level: levelId,
        score: 0,
        mistakes: 0,
        correctChars: 0,
        totalChars: 0,
        startTime: Date.now(),
        currentIndex: 0
    };
}

function getKeyId(char) {
    const lowerChar = char.toLowerCase();
    return lowerChar === ' ' ? 'key-space' : `key-${lowerChar}`;
}

// --- State ---
let currentState = createInitialState();

// --- DOM Elements ---
const screens = {
    start: document.getElementById('screen-start'),
    levels: document.getElementById('screen-levels'),
    play: document.getElementById('screen-play'),
    result: document.getElementById('screen-result')
};

const wordDisplay = document.getElementById('word-display');
const scoreVal = document.getElementById('score-val');
const levelVal = document.getElementById('level-val');
const currentHint = document.getElementById('current-char-hint');
const keyboardViz = document.getElementById('keyboard-viz');

// --- Initialization ---
function init() {
    setupStars();
    setupEventListeners();
    renderKeyboard();
}

// --- Star Background ---
function setupStars() {
    const canvas = document.getElementById('stars-canvas');
    const ctx = canvas.getContext('2d');
    let width, height, stars = [];

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        stars = Array.from({ length: 200 }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 2,
            speed: Math.random() * 0.5 + 0.1
        }));
    }

    function animate() {
        ctx.fillStyle = '#0d0d2b';
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = '#ffffff';
        stars.forEach(star => {
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fill();
            star.y += star.speed;
            if (star.y > height) star.y = 0;
        });
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    resize();
    animate();
}

// --- Keyboard Rendering ---
function renderKeyboard() {
    keyboardViz.innerHTML = '';
    KEYBOARD_LAYOUT.forEach(row => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'kb-row';
        row.forEach(key => {
            const keyDiv = document.createElement('div');
            keyDiv.className = 'kb-key';
            if (key === 'SPACE') keyDiv.classList.add('kb-space');
            keyDiv.textContent = key === 'SPACE' ? ' ' : key;
            keyDiv.id = `key-${key.toLowerCase()}`;
            rowDiv.appendChild(keyDiv);
        });
        keyboardViz.appendChild(rowDiv);
    });
}

// --- Screen Management ---
function showScreen(screenId) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[screenId].classList.add('active');
    currentState.screen = screenId;
}

// --- Game Logic ---
function startLevel(levelId) {
    currentState = startNewLevel(currentState, levelId);

    scoreVal.textContent = '0';
    levelVal.textContent = levelId;

    nextWord();
    showScreen('play');
}

function nextWord() {
    currentState.currentWord = selectNextTarget(currentState.level);
    currentState.currentIndex = 0;
    renderWord();
}

function renderWord() {
    wordDisplay.innerHTML = '';
    currentState.currentWord.split('').forEach((char, i) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '␣' : char;
        span.className = 'char';
        if (i === currentState.currentIndex) span.classList.add('current');
        wordDisplay.appendChild(span);
    });

    // Highlight key on virtual keyboard
    const targetChar = currentState.currentWord[currentState.currentIndex];

    // Clear previous highlights
    document.querySelectorAll('.kb-key').forEach(k => k.classList.remove('highlight'));

    const keyId = getKeyId(targetChar);
    const keyEl = document.getElementById(keyId);
    if (keyEl) keyEl.classList.add('highlight');
}

function handleInput(key) {
    if (currentState.screen !== 'play') return;

    const targetChar = currentState.currentWord[currentState.currentIndex];

    // Visual feedback for virtual keyboard
    const keyId = getKeyId(key);
    const keyEl = document.getElementById(keyId);
    if (keyEl) {
        keyEl.classList.add('active');
        setTimeout(() => keyEl.classList.remove('active'), 100);
    }

    if (checkInput(key, targetChar)) {
        // Correct
        const spans = wordDisplay.querySelectorAll('.char');
        spans[currentState.currentIndex].className = 'char correct';
        currentState = updateStateOnCorrectInput(currentState);
        scoreVal.textContent = currentState.score;

        if (isWordComplete(currentState)) {
            // Finished word/char
            if (shouldFinishLevel(currentState)) {
                finishLevel();
            } else {
                setTimeout(nextWord, 200);
            }
        } else {
            spans[currentState.currentIndex].classList.add('current');
            // Update highlight
            renderWord();
        }
    } else {
        // Incorrect
        const spans = wordDisplay.querySelectorAll('.char');
        spans[currentState.currentIndex].classList.add('incorrect');
        currentState = updateStateOnIncorrectInput(currentState);
        setTimeout(() => spans[currentState.currentIndex].classList.remove('incorrect'), 500);
    }
}

function finishLevel() {
    const endTime = Date.now();
    const { wpm, accuracy } = calculateStats(currentState, endTime);

    document.getElementById('final-wpm').textContent = `${wpm} WPM`;
    document.getElementById('final-accuracy').textContent = `${accuracy}%`;

    showScreen('result');
}

// --- Event Listeners ---
function setupEventListeners() {
    const startBtn = document.getElementById('start-btn');
    if (startBtn) {
        startBtn.addEventListener('click', () => showScreen('levels'));
    } else {
        console.warn('Start button not found');
    }

    // Logo returns to start screen
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.style.cursor = 'pointer';
        logo.addEventListener('click', () => showScreen('start'));
    }

    document.querySelectorAll('.level-card').forEach(card => {
        card.addEventListener('click', () => {
            const levelId = parseInt(card.dataset.level);
            startLevel(levelId);
        });
    });

    const restartBtn = document.getElementById('restart-btn');
    if (restartBtn) {
        restartBtn.addEventListener('click', () => showScreen('levels'));
    }

    const quitBtn = document.getElementById('quit-btn');
    if (quitBtn) {
        quitBtn.addEventListener('click', () => showScreen('levels'));
    }

    window.addEventListener('keydown', (e) => {
        // Ignore modifier keys
        if (e.key.length === 1 || e.key === 'Spacebar' || e.key === ' ') {
            const key = e.key === ' ' ? ' ' : e.key;
            handleInput(key);
            if (e.key === ' ') e.preventDefault(); // Prevent scrolling
        }
    });
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
