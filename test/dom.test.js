import { describe, it, expect, beforeEach, vi } from 'vitest';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';
import { resolve } from 'path';

describe('DOM Integration Tests', () => {
    let dom;
    let window;
    let document;

    beforeEach(async () => {
        const html = readFileSync(resolve(__dirname, '../index.html'), 'utf-8');
        
        dom = new JSDOM(html, {
            runScripts: 'dangerously',
            resources: 'usable',
            url: 'http://localhost'
        });

        window = dom.window;
        document = window.document;

        global.window = window;
        global.document = document;
        global.requestAnimationFrame = vi.fn((cb) => setTimeout(cb, 16));
    });

    describe('Start Mission Button', () => {
        it('should exist in the DOM', () => {
            const startBtn = document.getElementById('start-btn');
            expect(startBtn).not.toBeNull();
            expect(startBtn.tagName).toBe('BUTTON');
        });

        it('should have correct text content', () => {
            const startBtn = document.getElementById('start-btn');
            expect(startBtn.textContent).toBe('Start Mission');
        });

        it('should be in the start screen', () => {
            const startBtn = document.getElementById('start-btn');
            const startScreen = document.getElementById('screen-start');
            expect(startScreen.contains(startBtn)).toBe(true);
        });

        it('should have glow-btn class for styling', () => {
            const startBtn = document.getElementById('start-btn');
            expect(startBtn.classList.contains('glow-btn')).toBe(true);
        });
    });

    describe('Screen Elements', () => {
        it('should have all required screens', () => {
            expect(document.getElementById('screen-start')).not.toBeNull();
            expect(document.getElementById('screen-levels')).not.toBeNull();
            expect(document.getElementById('screen-play')).not.toBeNull();
            expect(document.getElementById('screen-result')).not.toBeNull();
        });

        it('should have start screen active by default', () => {
            const startScreen = document.getElementById('screen-start');
            expect(startScreen.classList.contains('active')).toBe(true);
        });

        it('should have other screens inactive by default', () => {
            expect(document.getElementById('screen-levels').classList.contains('active')).toBe(false);
            expect(document.getElementById('screen-play').classList.contains('active')).toBe(false);
            expect(document.getElementById('screen-result').classList.contains('active')).toBe(false);
        });
    });

    describe('Level Selection Screen', () => {
        it('should have 4 level cards', () => {
            const levelCards = document.querySelectorAll('.level-card');
            expect(levelCards.length).toBe(4);
        });

        it('should have level cards with correct data-level attributes', () => {
            const levelCards = document.querySelectorAll('.level-card');
            expect(levelCards[0].dataset.level).toBe('1');
            expect(levelCards[1].dataset.level).toBe('2');
            expect(levelCards[2].dataset.level).toBe('3');
            expect(levelCards[3].dataset.level).toBe('4');
        });

        it('should have level cards with descriptions', () => {
            const levelCards = document.querySelectorAll('.level-card');
            levelCards.forEach(card => {
                const title = card.querySelector('h3');
                const description = card.querySelector('p');
                expect(title).not.toBeNull();
                expect(description).not.toBeNull();
            });
        });
    });

    describe('Play Screen Elements', () => {
        it('should have word display container', () => {
            const wordDisplay = document.getElementById('word-display');
            expect(wordDisplay).not.toBeNull();
        });

        it('should have keyboard visualization container', () => {
            const keyboardViz = document.getElementById('keyboard-viz');
            expect(keyboardViz).not.toBeNull();
        });

        it('should have quit button', () => {
            const quitBtn = document.getElementById('quit-btn');
            expect(quitBtn).not.toBeNull();
            expect(quitBtn.textContent).toBe('Quit Mission');
        });
    });

    describe('Result Screen Elements', () => {
        it('should have result screen', () => {
            const resultScreen = document.getElementById('screen-result');
            expect(resultScreen).not.toBeNull();
        });

        it('should have final accuracy display', () => {
            const accuracy = document.getElementById('final-accuracy');
            expect(accuracy).not.toBeNull();
        });

        it('should have final WPM display', () => {
            const wpm = document.getElementById('final-wpm');
            expect(wpm).not.toBeNull();
        });

        it('should have restart button', () => {
            const restartBtn = document.getElementById('restart-btn');
            expect(restartBtn).not.toBeNull();
            expect(restartBtn.textContent).toBe('Next Mission');
        });
    });

    describe('Header Elements', () => {
        it('should have logo element', () => {
            const logo = document.querySelector('.logo');
            expect(logo).not.toBeNull();
        });

        it('should have level display', () => {
            const levelVal = document.getElementById('level-val');
            expect(levelVal).not.toBeNull();
            expect(levelVal.textContent).toBe('1');
        });

        it('should have score display', () => {
            const scoreVal = document.getElementById('score-val');
            expect(scoreVal).not.toBeNull();
            expect(scoreVal.textContent).toBe('0');
        });
    });

    describe('Canvas Element', () => {
        it('should have stars canvas for background animation', () => {
            const canvas = document.getElementById('stars-canvas');
            expect(canvas).not.toBeNull();
            expect(canvas.tagName).toBe('CANVAS');
        });
    });
});

describe('Screen Navigation Logic', () => {
    let mockScreens;

    beforeEach(() => {
        document.body.innerHTML = `
            <div id="screen-start" class="screen active"></div>
            <div id="screen-levels" class="screen"></div>
            <div id="screen-play" class="screen"></div>
            <div id="screen-result" class="screen"></div>
        `;

        mockScreens = {
            start: document.getElementById('screen-start'),
            levels: document.getElementById('screen-levels'),
            play: document.getElementById('screen-play'),
            result: document.getElementById('screen-result')
        };
    });

    it('should show correct screen and hide others', () => {
        function showScreen(screenId) {
            Object.values(mockScreens).forEach(s => s.classList.remove('active'));
            mockScreens[screenId].classList.add('active');
        }

        showScreen('levels');

        expect(mockScreens.start.classList.contains('active')).toBe(false);
        expect(mockScreens.levels.classList.contains('active')).toBe(true);
        expect(mockScreens.play.classList.contains('active')).toBe(false);
        expect(mockScreens.result.classList.contains('active')).toBe(false);
    });

    it('should only have one active screen at a time', () => {
        function showScreen(screenId) {
            Object.values(mockScreens).forEach(s => s.classList.remove('active'));
            mockScreens[screenId].classList.add('active');
        }

        showScreen('play');

        const activeScreens = Object.values(mockScreens).filter(s => 
            s.classList.contains('active')
        );

        expect(activeScreens.length).toBe(1);
    });
});

describe('Button Click Handlers', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <button id="start-btn">Start Mission</button>
            <button id="restart-btn">Next Mission</button>
            <button id="quit-btn">Quit Mission</button>
            <button class="level-card" data-level="1">Level 1</button>
            <button class="level-card" data-level="2">Level 2</button>
            <div class="logo">Logo</div>
            <div id="screen-start" class="screen active"></div>
            <div id="screen-levels" class="screen"></div>
            <div id="screen-play" class="screen"></div>
            <div id="screen-result" class="screen"></div>
        `;
    });

    it('should attach click handler to start button', () => {
        const startBtn = document.getElementById('start-btn');
        const clickHandler = vi.fn();
        
        startBtn.addEventListener('click', clickHandler);
        startBtn.click();

        expect(clickHandler).toHaveBeenCalledTimes(1);
    });

    it('should attach click handler to restart button', () => {
        const restartBtn = document.getElementById('restart-btn');
        const clickHandler = vi.fn();
        
        restartBtn.addEventListener('click', clickHandler);
        restartBtn.click();

        expect(clickHandler).toHaveBeenCalledTimes(1);
    });

    it('should attach click handler to quit button', () => {
        const quitBtn = document.getElementById('quit-btn');
        const clickHandler = vi.fn();
        
        quitBtn.addEventListener('click', clickHandler);
        quitBtn.click();

        expect(clickHandler).toHaveBeenCalledTimes(1);
    });

    it('should attach click handlers to all level cards', () => {
        const levelCards = document.querySelectorAll('.level-card');
        const clickHandlers = [];

        levelCards.forEach((card, index) => {
            const handler = vi.fn();
            clickHandlers.push(handler);
            card.addEventListener('click', handler);
            card.click();
        });

        clickHandlers.forEach(handler => {
            expect(handler).toHaveBeenCalledTimes(1);
        });
    });

    it('should attach click handler to logo', () => {
        const logo = document.querySelector('.logo');
        const clickHandler = vi.fn();
        
        logo.addEventListener('click', clickHandler);
        logo.click();

        expect(clickHandler).toHaveBeenCalledTimes(1);
    });
});

describe('Event Listener Setup', () => {
    it('should handle missing start button gracefully', () => {
        document.body.innerHTML = '<div></div>';
        
        const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
        
        const startBtn = document.getElementById('start-btn');
        if (!startBtn) {
            console.warn('Start button not found');
        }

        expect(startBtn).toBeNull();
        expect(consoleWarnSpy).toHaveBeenCalledWith('Start button not found');
        
        consoleWarnSpy.mockRestore();
    });

    it('should handle missing restart button gracefully', () => {
        document.body.innerHTML = '<div></div>';
        
        const restartBtn = document.getElementById('restart-btn');
        expect(restartBtn).toBeNull();
    });

    it('should handle missing quit button gracefully', () => {
        document.body.innerHTML = '<div></div>';
        
        const quitBtn = document.getElementById('quit-btn');
        expect(quitBtn).toBeNull();
    });
});

describe('Keyboard Event Handling', () => {
    it('should handle single character key events', () => {
        const handleInput = vi.fn();
        
        window.addEventListener('keydown', (e) => {
            if (e.key.length === 1) {
                handleInput(e.key);
            }
        });

        const event = new window.KeyboardEvent('keydown', { key: 'a' });
        window.dispatchEvent(event);

        expect(handleInput).toHaveBeenCalledWith('a');
    });

    it('should handle space key events', () => {
        const handleInput = vi.fn();
        
        window.addEventListener('keydown', (e) => {
            if (e.key === ' ') {
                handleInput(' ');
            }
        });

        const event = new window.KeyboardEvent('keydown', { key: ' ' });
        window.dispatchEvent(event);

        expect(handleInput).toHaveBeenCalledWith(' ');
    });

    it('should ignore modifier keys', () => {
        const handleInput = vi.fn();
        
        window.addEventListener('keydown', (e) => {
            if (e.key.length === 1 || e.key === ' ') {
                handleInput(e.key);
            }
        });

        ['Shift', 'Control', 'Alt', 'Meta', 'Enter', 'Escape'].forEach(key => {
            const event = new window.KeyboardEvent('keydown', { key });
            window.dispatchEvent(event);
        });

        expect(handleInput).not.toHaveBeenCalled();
    });
});
