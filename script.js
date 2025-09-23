class GoldMinerGame {
    constructor() {
        this.score = 0;
        this.level = 1;
        this.time = 60;
        this.target = 500;
        this.gameRunning = false;
        this.hookMoving = false;
        this.treasures = [];
        this.timer = null;
        this.hookPosition = { x: 0, y: 0 };
        this.ropeLength = 0;
        this.caughtTreasure = null;

        this.initializeElements();
        this.setupEventListeners();
        this.generateTreasures();
    }

    initializeElements() {
        this.scoreElement = document.getElementById('score');
        this.levelElement = document.getElementById('level');
        this.targetElement = document.getElementById('target');
        this.timeElement = document.getElementById('time');
        this.startBtn = document.getElementById('startBtn');
        this.restartBtn = document.getElementById('restartBtn');
        this.gameModal = document.getElementById('gameModal');
        this.modalTitle = document.getElementById('modalTitle');
        this.modalMessage = document.getElementById('modalMessage');
        this.nextLevelBtn = document.getElementById('nextLevelBtn');
        this.playAgainBtn = document.getElementById('playAgainBtn');
        this.rope = document.getElementById('rope');
        this.hook = document.getElementById('hook');
        this.underground = document.querySelector('.underground');
    }

    setupEventListeners() {
        this.startBtn.addEventListener('click', () => this.startGame());
        this.restartBtn.addEventListener('click', () => this.restartGame());
        this.nextLevelBtn.addEventListener('click', () => this.nextLevel());
        this.playAgainBtn.addEventListener('click', () => this.restartGame());

        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                if (this.gameRunning && !this.hookMoving) {
                    this.throwHook();
                }
            }
        });

        // 点击游戏区域也可以放钩子
        document.querySelector('.game-area').addEventListener('click', (e) => {
            if (this.gameRunning && !this.hookMoving) {
                this.throwHook();
            }
        });
    }

    generateTreasures() {
        this.underground.innerHTML = '';
        this.treasures = [];

        const treasureTypes = [
            { symbol: '🏆', type: 'gold-big', value: 300, weight: 3 },
            { symbol: '🥇', type: 'gold-small', value: 100, weight: 2 },
            { symbol: '💎', type: 'diamond', value: 200, weight: 2 },
            { symbol: '🪨', type: 'stone', value: 10, weight: 5 }
        ];

        // 根据关卡调整宝物数量
        const treasureCount = Math.min(15 + this.level * 2, 25);

        for (let i = 0; i < treasureCount; i++) {
            const randomType = treasureTypes[Math.floor(Math.random() * treasureTypes.length)];
            const treasure = document.createElement('div');
            treasure.className = `treasure ${randomType.type}`;
            treasure.textContent = randomType.symbol;
            treasure.dataset.value = randomType.value;
            treasure.dataset.weight = randomType.weight;

            // 随机位置
            treasure.style.left = Math.random() * 700 + 50 + 'px';
            treasure.style.top = Math.random() * 300 + 100 + 'px';

            this.underground.appendChild(treasure);
            this.treasures.push(treasure);
        }
    }

    startGame() {
        this.gameRunning = true;
        this.startBtn.disabled = true;
        this.startTimer();
        this.updateDisplay();
    }

    startTimer() {
        this.timer = setInterval(() => {
            this.time--;
            this.timeElement.textContent = this.time;

            if (this.time <= 0) {
                this.endGame();
            }
        }, 1000);
    }

    throwHook() {
        if (this.hookMoving) return;

        this.hookMoving = true;
        this.ropeLength = 0;

        // 钩子向下移动
        const moveDown = () => {
            this.ropeLength += 5;
            this.rope.style.height = this.ropeLength + 'px';
            this.hook.style.top = 30 + this.ropeLength + 'px';

            // 检查是否碰到宝物
            const hookRect = this.hook.getBoundingClientRect();
            let hit = false;

            for (let treasure of this.treasures) {
                if (treasure.classList.contains('caught')) continue;

                const treasureRect = treasure.getBoundingClientRect();
                if (this.isColliding(hookRect, treasureRect)) {
                    this.catchTreasure(treasure);
                    hit = true;
                    break;
                }
            }

            // 检查是否到达底部
            if (this.ropeLength >= 400 || hit) {
                this.pullBackHook();
            } else {
                requestAnimationFrame(moveDown);
            }
        };

        moveDown();
    }

    isColliding(rect1, rect2) {
        return !(rect1.right < rect2.left ||
                rect1.left > rect2.right ||
                rect1.bottom < rect2.top ||
                rect1.top > rect2.bottom);
    }

    catchTreasure(treasure) {
        this.caughtTreasure = treasure;
        treasure.classList.add('caught');

        // 播放抓取音效
        this.playSound('catch');
    }

    pullBackHook() {
        const weight = this.caughtTreasure ? parseInt(this.caughtTreasure.dataset.weight) : 1;
        const pullSpeed = Math.max(2, 8 - weight);

        const moveUp = () => {
            this.ropeLength -= pullSpeed;

            if (this.ropeLength <= 0) {
                this.ropeLength = 0;
                this.rope.style.height = '0px';
                this.hook.style.top = '30px';

                // 如果抓到了宝物，增加分数
                if (this.caughtTreasure) {
                    const value = parseInt(this.caughtTreasure.dataset.value);
                    this.score += value;
                    this.scoreElement.textContent = this.score;
                    this.showScoreEffect(value);

                    // 移除宝物
                    this.caughtTreasure.remove();
                    this.treasures = this.treasures.filter(t => t !== this.caughtTreasure);
                    this.caughtTreasure = null;

                    // 播放得分音效
                    this.playSound('score');
                }

                this.hookMoving = false;

                // 检查是否完成关卡
                this.checkLevelComplete();
            } else {
                this.rope.style.height = this.ropeLength + 'px';
                this.hook.style.top = 30 + this.ropeLength + 'px';

                // 如果有宝物，让它跟着钩子移动
                if (this.caughtTreasure && !this.caughtTreasure.classList.contains('caught')) {
                    this.caughtTreasure.style.position = 'absolute';
                    this.caughtTreasure.style.left = this.hook.style.left;
                    this.caughtTreasure.style.top = this.hook.style.top;
                }

                requestAnimationFrame(moveUp);
            }
        };

        moveUp();
    }

    showScoreEffect(value) {
        const effect = document.createElement('div');
        effect.textContent = `+${value}`;
        effect.style.cssText = `
            position: absolute;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            color: #FFD700;
            font-size: 2em;
            font-weight: bold;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
            pointer-events: none;
            z-index: 100;
            animation: score-float 2s ease-out forwards;
        `;

        // 添加CSS动画
        if (!document.querySelector('#score-animation-style')) {
            const style = document.createElement('style');
            style.id = 'score-animation-style';
            style.textContent = `
                @keyframes score-float {
                    0% { opacity: 1; transform: translateX(-50%) translateY(0); }
                    100% { opacity: 0; transform: translateX(-50%) translateY(-50px); }
                }
            `;
            document.head.appendChild(style);
        }

        document.querySelector('.game-area').appendChild(effect);

        setTimeout(() => {
            effect.remove();
        }, 2000);
    }

    checkLevelComplete() {
        if (this.score >= this.target) {
            this.levelComplete();
        }
    }

    levelComplete() {
        this.gameRunning = false;
        clearInterval(this.timer);

        this.modalTitle.textContent = '🎉 恭喜过关！';
        this.modalMessage.textContent = `你获得了 ${this.score} 金币，成功完成第 ${this.level} 关！`;
        this.gameModal.classList.remove('hidden');

        this.playSound('levelComplete');
    }

    nextLevel() {
        this.level++;
        this.target += 200;
        this.time = 60;
        this.hookMoving = false;
        this.caughtTreasure = null;
        this.ropeLength = 0;

        this.rope.style.height = '0px';
        this.hook.style.top = '30px';

        this.generateTreasures();
        this.updateDisplay();
        this.gameModal.classList.add('hidden');
        this.startBtn.disabled = false;
    }

    endGame() {
        this.gameRunning = false;
        clearInterval(this.timer);

        if (this.score >= this.target) {
            this.levelComplete();
        } else {
            this.modalTitle.textContent = '⏰ 时间到！';
            this.modalMessage.textContent = `游戏结束！你获得了 ${this.score} 金币，距离目标还差 ${this.target - this.score} 金币。`;
            this.gameModal.classList.remove('hidden');
            this.playSound('gameOver');
        }
    }

    restartGame() {
        this.score = 0;
        this.level = 1;
        this.time = 60;
        this.target = 500;
        this.gameRunning = false;
        this.hookMoving = false;
        this.caughtTreasure = null;
        this.ropeLength = 0;

        clearInterval(this.timer);

        this.rope.style.height = '0px';
        this.hook.style.top = '30px';

        this.generateTreasures();
        this.updateDisplay();
        this.gameModal.classList.add('hidden');
        this.startBtn.disabled = false;
    }

    updateDisplay() {
        this.scoreElement.textContent = this.score;
        this.levelElement.textContent = this.level;
        this.targetElement.textContent = this.target;
        this.timeElement.textContent = this.time;
    }

    playSound(type) {
        // 使用Web Audio API创建简单的音效
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            switch(type) {
                case 'catch':
                    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
                    oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
                    break;
                case 'score':
                    oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
                    oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.2);
                    break;
                case 'levelComplete':
                    oscillator.frequency.setValueAtTime(523, audioContext.currentTime); // C
                    oscillator.frequency.setValueAtTime(659, audioContext.currentTime + 0.1); // E
                    oscillator.frequency.setValueAtTime(784, audioContext.currentTime + 0.2); // G
                    break;
                case 'gameOver':
                    oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
                    oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.5);
                    break;
            }

            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
        } catch (e) {
            // 如果音频API不支持，静默失败
        }
    }
}

// 游戏初始化
document.addEventListener('DOMContentLoaded', () => {
    const game = new GoldMinerGame();

    // 添加触摸支持
    let touchStartY = 0;
    document.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
    });

    document.addEventListener('touchend', (e) => {
        const touchEndY = e.changedTouches[0].clientY;
        if (Math.abs(touchEndY - touchStartY) < 50) { // 简单点击
            if (game.gameRunning && !game.hookMoving) {
                game.throwHook();
            }
        }
    });
});