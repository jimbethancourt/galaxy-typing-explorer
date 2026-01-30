import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
    LEVELS,
    KEYBOARD_LAYOUT,
    createInitialState,
    getRandomChar,
    getRandomWord,
    selectNextTarget,
    checkInput,
    updateStateOnCorrectInput,
    updateStateOnIncorrectInput,
    isWordComplete,
    shouldFinishLevel,
    calculateStats,
    startNewLevel,
    getKeyId
} from '../gameLogic.js';

describe('LEVELS constant', () => {
    it('should have 4 levels defined', () => {
        expect(Object.keys(LEVELS)).toHaveLength(4);
    });

    it('should have correct level 1 configuration', () => {
        expect(LEVELS[1]).toEqual({
            name: 'Home Row',
            chars: 'fj dksl a;',
            type: 'chars'
        });
    });

    it('should have correct level 4 configuration', () => {
        expect(LEVELS[4].type).toBe('words');
        expect(LEVELS[4].words).toBeInstanceOf(Array);
        expect(LEVELS[4].words.length).toBeGreaterThan(0);
    });
});

describe('KEYBOARD_LAYOUT constant', () => {
    it('should have 4 rows', () => {
        expect(KEYBOARD_LAYOUT).toHaveLength(4);
    });

    it('should have correct top row', () => {
        expect(KEYBOARD_LAYOUT[0]).toEqual(['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P']);
    });

    it('should have space bar in last row', () => {
        expect(KEYBOARD_LAYOUT[3]).toEqual(['SPACE']);
    });
});

describe('createInitialState', () => {
    it('should create initial state with correct default values', () => {
        const state = createInitialState();
        
        expect(state.screen).toBe('start');
        expect(state.level).toBe(1);
        expect(state.score).toBe(0);
        expect(state.currentWord).toBe('');
        expect(state.currentIndex).toBe(0);
        expect(state.mistakes).toBe(0);
        expect(state.startTime).toBeNull();
        expect(state.totalChars).toBe(0);
        expect(state.correctChars).toBe(0);
    });
});

describe('getRandomChar', () => {
    it('should return a character from level 1', () => {
        const char = getRandomChar(1);
        const validChars = 'fjdksla;';
        expect(validChars).toContain(char);
    });

    it('should return a character from level 2', () => {
        const char = getRandomChar(2);
        const validChars = 'qwertyuiop';
        expect(validChars).toContain(char);
    });

    it('should throw error for word level', () => {
        expect(() => getRandomChar(4)).toThrow('Invalid level for character selection');
    });

    it('should throw error for invalid level', () => {
        expect(() => getRandomChar(999)).toThrow('Invalid level for character selection');
    });
});

describe('getRandomWord', () => {
    it('should return a word from level 4', () => {
        const word = getRandomWord(4);
        expect(LEVELS[4].words).toContain(word);
    });

    it('should throw error for character level', () => {
        expect(() => getRandomWord(1)).toThrow('Invalid level for word selection');
    });

    it('should throw error for invalid level', () => {
        expect(() => getRandomWord(999)).toThrow('Invalid level for word selection');
    });
});

describe('selectNextTarget', () => {
    it('should return a character for char-based levels', () => {
        const target = selectNextTarget(1);
        expect(typeof target).toBe('string');
        expect(target.length).toBe(1);
    });

    it('should return a word for word-based levels', () => {
        const target = selectNextTarget(4);
        expect(typeof target).toBe('string');
        expect(LEVELS[4].words).toContain(target);
    });

    it('should throw error for invalid level', () => {
        expect(() => selectNextTarget(999)).toThrow('Invalid level');
    });
});

describe('checkInput', () => {
    it('should return true for matching characters', () => {
        expect(checkInput('a', 'a')).toBe(true);
    });

    it('should return false for non-matching characters', () => {
        expect(checkInput('a', 'b')).toBe(false);
    });

    it('should be case insensitive', () => {
        expect(checkInput('A', 'a')).toBe(true);
        expect(checkInput('a', 'A')).toBe(true);
    });

    it('should handle space character', () => {
        expect(checkInput(' ', ' ')).toBe(true);
    });

    it('should handle semicolon', () => {
        expect(checkInput(';', ';')).toBe(true);
    });
});

describe('updateStateOnCorrectInput', () => {
    it('should increment currentIndex', () => {
        const state = { ...createInitialState(), currentIndex: 0 };
        const newState = updateStateOnCorrectInput(state);
        expect(newState.currentIndex).toBe(1);
    });

    it('should increment correctChars', () => {
        const state = { ...createInitialState(), correctChars: 5 };
        const newState = updateStateOnCorrectInput(state);
        expect(newState.correctChars).toBe(6);
    });

    it('should add 10 to score', () => {
        const state = { ...createInitialState(), score: 20 };
        const newState = updateStateOnCorrectInput(state);
        expect(newState.score).toBe(30);
    });

    it('should increment totalChars', () => {
        const state = { ...createInitialState(), totalChars: 3 };
        const newState = updateStateOnCorrectInput(state);
        expect(newState.totalChars).toBe(4);
    });

    it('should not mutate original state', () => {
        const state = createInitialState();
        const originalScore = state.score;
        updateStateOnCorrectInput(state);
        expect(state.score).toBe(originalScore);
    });
});

describe('updateStateOnIncorrectInput', () => {
    it('should increment mistakes', () => {
        const state = { ...createInitialState(), mistakes: 2 };
        const newState = updateStateOnIncorrectInput(state);
        expect(newState.mistakes).toBe(3);
    });

    it('should increment totalChars', () => {
        const state = { ...createInitialState(), totalChars: 5 };
        const newState = updateStateOnIncorrectInput(state);
        expect(newState.totalChars).toBe(6);
    });

    it('should not change score', () => {
        const state = { ...createInitialState(), score: 50 };
        const newState = updateStateOnIncorrectInput(state);
        expect(newState.score).toBe(50);
    });

    it('should not mutate original state', () => {
        const state = createInitialState();
        const originalMistakes = state.mistakes;
        updateStateOnIncorrectInput(state);
        expect(state.mistakes).toBe(originalMistakes);
    });
});

describe('isWordComplete', () => {
    it('should return false when index is less than word length', () => {
        const state = { currentWord: 'hello', currentIndex: 2 };
        expect(isWordComplete(state)).toBe(false);
    });

    it('should return true when index equals word length', () => {
        const state = { currentWord: 'hello', currentIndex: 5 };
        expect(isWordComplete(state)).toBe(true);
    });

    it('should return true when index exceeds word length', () => {
        const state = { currentWord: 'hello', currentIndex: 6 };
        expect(isWordComplete(state)).toBe(true);
    });

    it('should handle empty word', () => {
        const state = { currentWord: '', currentIndex: 0 };
        expect(isWordComplete(state)).toBe(true);
    });
});

describe('shouldFinishLevel', () => {
    it('should return false when score is below 100', () => {
        const state = { score: 99 };
        expect(shouldFinishLevel(state)).toBe(false);
    });

    it('should return true when score is exactly 100', () => {
        const state = { score: 100 };
        expect(shouldFinishLevel(state)).toBe(true);
    });

    it('should return true when score is above 100', () => {
        const state = { score: 150 };
        expect(shouldFinishLevel(state)).toBe(true);
    });

    it('should return false when score is 0', () => {
        const state = { score: 0 };
        expect(shouldFinishLevel(state)).toBe(false);
    });
});

describe('calculateStats', () => {
    it('should calculate WPM correctly', () => {
        const state = {
            startTime: Date.now() - 60000,
            correctChars: 50,
            totalChars: 50
        };
        const stats = calculateStats(state, Date.now());
        expect(stats.wpm).toBe(10);
    });

    it('should calculate accuracy correctly', () => {
        const state = {
            startTime: Date.now() - 60000,
            correctChars: 80,
            totalChars: 100
        };
        const stats = calculateStats(state, Date.now());
        expect(stats.accuracy).toBe(80);
    });

    it('should handle 100% accuracy', () => {
        const state = {
            startTime: Date.now() - 60000,
            correctChars: 100,
            totalChars: 100
        };
        const stats = calculateStats(state, Date.now());
        expect(stats.accuracy).toBe(100);
    });

    it('should return 0 WPM when no time has passed', () => {
        const now = Date.now();
        const state = {
            startTime: now,
            correctChars: 50,
            totalChars: 50
        };
        const stats = calculateStats(state, now);
        expect(stats.wpm).toBe(0);
    });

    it('should round WPM to nearest integer', () => {
        const state = {
            startTime: Date.now() - 60000,
            correctChars: 27,
            totalChars: 30
        };
        const stats = calculateStats(state, Date.now());
        expect(Number.isInteger(stats.wpm)).toBe(true);
    });

    it('should round accuracy to nearest integer', () => {
        const state = {
            startTime: Date.now() - 60000,
            correctChars: 33,
            totalChars: 100
        };
        const stats = calculateStats(state, Date.now());
        expect(Number.isInteger(stats.accuracy)).toBe(true);
        expect(stats.accuracy).toBe(33);
    });
});

describe('startNewLevel', () => {
    it('should set level to specified levelId', () => {
        const state = createInitialState();
        const newState = startNewLevel(state, 3);
        expect(newState.level).toBe(3);
    });

    it('should reset score to 0', () => {
        const state = { ...createInitialState(), score: 100 };
        const newState = startNewLevel(state, 2);
        expect(newState.score).toBe(0);
    });

    it('should reset mistakes to 0', () => {
        const state = { ...createInitialState(), mistakes: 10 };
        const newState = startNewLevel(state, 2);
        expect(newState.mistakes).toBe(0);
    });

    it('should set startTime to current time', () => {
        const beforeTime = Date.now();
        const state = createInitialState();
        const newState = startNewLevel(state, 1);
        const afterTime = Date.now();
        
        expect(newState.startTime).toBeGreaterThanOrEqual(beforeTime);
        expect(newState.startTime).toBeLessThanOrEqual(afterTime);
    });

    it('should reset currentIndex to 0', () => {
        const state = { ...createInitialState(), currentIndex: 5 };
        const newState = startNewLevel(state, 1);
        expect(newState.currentIndex).toBe(0);
    });

    it('should not mutate original state', () => {
        const state = { ...createInitialState(), score: 50 };
        const originalScore = state.score;
        startNewLevel(state, 2);
        expect(state.score).toBe(originalScore);
    });
});

describe('getKeyId', () => {
    it('should return key-space for space character', () => {
        expect(getKeyId(' ')).toBe('key-space');
    });

    it('should return key-{char} for regular characters', () => {
        expect(getKeyId('a')).toBe('key-a');
        expect(getKeyId('z')).toBe('key-z');
    });

    it('should convert uppercase to lowercase', () => {
        expect(getKeyId('A')).toBe('key-a');
        expect(getKeyId('Z')).toBe('key-z');
    });

    it('should handle semicolon', () => {
        expect(getKeyId(';')).toBe('key-;');
    });
});
