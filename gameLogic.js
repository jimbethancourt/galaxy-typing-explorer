export const LEVELS = {
    1: { name: 'Home Row', chars: 'fj dksl a;', type: 'chars' },
    2: { name: 'Top Row', chars: 'qwertyuiop', type: 'chars' },
    3: { name: 'Bottom Row', chars: 'zxcvbnm', type: 'chars' },
    4: { name: 'Short Words', words: ['cat', 'dog', 'sun', 'star', 'moon', 'ship', 'play', 'fast', 'jump', 'blue', 'red', 'gold'], type: 'words' }
};

export const KEYBOARD_LAYOUT = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
    ['SPACE']
];

export function createInitialState() {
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

export function getRandomChar(levelId) {
    const levelData = LEVELS[levelId];
    if (!levelData || levelData.type !== 'chars') {
        throw new Error('Invalid level for character selection');
    }
    const chars = levelData.chars.replace(/ /g, '');
    return chars[Math.floor(Math.random() * chars.length)];
}

export function getRandomWord(levelId) {
    const levelData = LEVELS[levelId];
    if (!levelData || levelData.type !== 'words') {
        throw new Error('Invalid level for word selection');
    }
    return levelData.words[Math.floor(Math.random() * levelData.words.length)];
}

export function selectNextTarget(levelId) {
    const levelData = LEVELS[levelId];
    if (!levelData) {
        throw new Error('Invalid level');
    }
    
    if (levelData.type === 'chars') {
        return getRandomChar(levelId);
    } else {
        return getRandomWord(levelId);
    }
}

export function checkInput(pressedChar, targetChar) {
    return pressedChar.toLowerCase() === targetChar.toLowerCase();
}

export function updateStateOnCorrectInput(state) {
    return {
        ...state,
        currentIndex: state.currentIndex + 1,
        correctChars: state.correctChars + 1,
        score: state.score + 10,
        totalChars: state.totalChars + 1
    };
}

export function updateStateOnIncorrectInput(state) {
    return {
        ...state,
        mistakes: state.mistakes + 1,
        totalChars: state.totalChars + 1
    };
}

export function isWordComplete(state) {
    return state.currentIndex >= state.currentWord.length;
}

export function shouldFinishLevel(state) {
    return state.score >= 100;
}

export function calculateStats(state, endTime) {
    const durationMinutes = (endTime - state.startTime) / 60000;
    const wpm = Math.round((state.correctChars / 5) / durationMinutes) || 0;
    const accuracy = Math.round((state.correctChars / state.totalChars) * 100) || 0;
    
    return { wpm, accuracy };
}

export function startNewLevel(state, levelId) {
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

export function getKeyId(char) {
    const lowerChar = char.toLowerCase();
    return lowerChar === ' ' ? 'key-space' : `key-${lowerChar}`;
}
