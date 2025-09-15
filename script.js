// 诗词接龙游戏主逻辑
class PoetryGame {
    constructor() {
        this.currentPoem = null;
        this.score = 0;
        this.combo = 0;
        this.difficulty = 'easy';
        this.gameStarted = false;
        this.history = [];
        this.hintsUsed = 0;
        
        this.initializeElements();
        this.bindEvents();
        this.updateDisplay();
    }
    
    initializeElements() {
        // 获取DOM元素
        this.elements = {
            currentPoem: document.getElementById('currentPoem'),
            poemInput: document.getElementById('poemInput'),
            submitBtn: document.getElementById('submitBtn'),
            hintBtn: document.getElementById('hintBtn'),
            startBtn: document.getElementById('startBtn'),
            resetBtn: document.getElementById('resetBtn'),
            difficultySelect: document.getElementById('difficultySelect'),
            score: document.getElementById('score'),
            combo: document.getElementById('combo'),
            difficulty: document.getElementById('difficulty'),
            historyList: document.getElementById('historyList')
        };
    }
    
    bindEvents() {
        // 绑定事件监听器
        this.elements.startBtn.addEventListener('click', () => this.startGame());
        this.elements.resetBtn.addEventListener('click', () => this.resetGame());
        this.elements.submitBtn.addEventListener('click', () => this.submitAnswer());
        this.elements.hintBtn.addEventListener('click', () => this.showHint());
        this.elements.difficultySelect.addEventListener('change', (e) => {
            this.difficulty = e.target.value;
            this.updateDifficultyDisplay();
        });
        
        // 输入框回车提交
        this.elements.poemInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !this.elements.submitBtn.disabled) {
                this.submitAnswer();
            }
        });
        
        // 输入框实时验证
        this.elements.poemInput.addEventListener('input', () => {
            this.validateInput();
        });
    }
    
    startGame() {
        this.gameStarted = true;
        this.score = 0;
        this.combo = 0;
        this.history = [];
        this.hintsUsed = 0;
        
        // 获取随机开始诗句
        this.currentPoem = getRandomPoem(this.difficulty);
        
        // 更新UI
        this.updateCurrentPoem();
        this.updateDisplay();
        this.enableGameControls();
        
        // 清空历史记录
        this.elements.historyList.innerHTML = '';
        
        console.log('游戏开始！当前诗句：', this.currentPoem.text);
    }
    
    resetGame() {
        this.gameStarted = false;
        this.currentPoem = null;
        this.score = 0;
        this.combo = 0;
        this.history = [];
        this.hintsUsed = 0;
        
        this.updateDisplay();
        this.disableGameControls();
        this.elements.historyList.innerHTML = '';
        
        // 重置当前诗句显示
        this.elements.currentPoem.innerHTML = `
            <div class="poem-text">点击开始游戏</div>
            <div class="poem-author"></div>
        `;
        this.elements.currentPoem.className = 'current-poem';
    }
    
    submitAnswer() {
        const userInput = this.elements.poemInput.value.trim();
        if (!userInput) return;
        
        // 验证输入的诗句是否存在
        const foundPoem = validatePoem(userInput);
        if (!foundPoem) {
            this.showError('输入的诗句不在数据库中，请输入准确的诗句！');
            return;
        }
        
        // 检查接龙是否正确
        const isCorrect = checkConnection(this.currentPoem.text, foundPoem.text);
        
        if (isCorrect) {
            this.handleCorrectAnswer(foundPoem);
        } else {
            this.handleWrongAnswer(foundPoem);
        }
        
        // 清空输入框
        this.elements.poemInput.value = '';
    }
    
    handleCorrectAnswer(foundPoem) {
        // 计算得分
        let points = this.calculatePoints(foundPoem);
        this.score += points;
        this.combo += 1;
        
        // 添加到历史记录
        this.addToHistory(this.currentPoem, foundPoem, points, true);
        
        // 更新当前诗句
        this.currentPoem = foundPoem;
        this.updateCurrentPoem();
        
        // 显示成功状态
        this.showSuccess(`正确！+${points}分`);
        
        // 更新显示
        this.updateDisplay();
        
        console.log('回答正确！', foundPoem.text);
    }
    
    handleWrongAnswer(foundPoem) {
        // 重置连击
        this.combo = 0;
        
        // 扣分
        const penalty = Math.max(10, Math.floor(this.score * 0.1));
        this.score = Math.max(0, this.score - penalty);
        
        // 添加到历史记录
        this.addToHistory(this.currentPoem, foundPoem, -penalty, false);
        
        // 显示错误状态
        this.showError(`接龙错误！-${penalty}分`);
        
        // 更新显示
        this.updateDisplay();
        
        console.log('回答错误！', foundPoem.text);
    }
    
    calculatePoints(poem) {
        let basePoints = 10;
        
        // 难度加成
        switch (poem.difficulty) {
            case 'easy': basePoints = 10; break;
            case 'medium': basePoints = 20; break;
            case 'hard': basePoints = 30; break;
        }
        
        // 连击加成
        const comboBonus = Math.floor(this.combo * 0.5);
        
        // 提示惩罚
        const hintPenalty = this.hintsUsed * 2;
        
        return Math.max(1, basePoints + comboBonus - hintPenalty);
    }
    
    showHint() {
        if (!this.gameStarted || !this.currentPoem) return;
        
        const lastChar = this.currentPoem.text.charAt(this.currentPoem.text.length - 1);
        const possiblePoems = getMatchingPoems(lastChar, this.difficulty);
        
        if (possiblePoems.length === 0) {
            alert('没有找到合适的接龙诗句，请尝试其他难度！');
            return;
        }
        
        // 随机选择一个提示
        const hintPoem = possiblePoems[Math.floor(Math.random() * possiblePoems.length)];
        
        // 显示部分提示
        const hintText = this.createHint(hintPoem.text);
        alert(`提示：${hintText}\n作者：${hintPoem.author}`);
        
        // 增加提示使用次数
        this.hintsUsed++;
        
        console.log('显示提示：', hintPoem.text);
    }
    
    createHint(text) {
        // 显示首字和部分字符
        if (text.length <= 3) {
            return text.charAt(0) + '○'.repeat(text.length - 1);
        } else {
            const middle = Math.floor(text.length / 2);
            return text.charAt(0) + '○'.repeat(middle - 1) + text.charAt(middle) + '○'.repeat(text.length - middle - 1);
        }
    }
    
    validateInput() {
        const input = this.elements.poemInput.value.trim();
        if (!input || !this.gameStarted) return;
        
        // 检查是否为有效诗句
        const foundPoem = validatePoem(input);
        if (foundPoem) {
            this.elements.poemInput.style.borderColor = '#48bb78';
        } else {
            this.elements.poemInput.style.borderColor = '#e53e3e';
        }
    }
    
    addToHistory(fromPoem, toPoem, points, isCorrect) {
        const historyItem = {
            from: fromPoem,
            to: toPoem,
            points: points,
            isCorrect: isCorrect,
            timestamp: new Date()
        };
        
        this.history.unshift(historyItem);
        
        // 限制历史记录数量
        if (this.history.length > 10) {
            this.history = this.history.slice(0, 10);
        }
        
        this.updateHistoryDisplay();
    }
    
    updateHistoryDisplay() {
        this.elements.historyList.innerHTML = '';
        
        this.history.forEach(item => {
            const historyDiv = document.createElement('div');
            historyDiv.className = 'history-item';
            
            const lastChar = item.from.text.charAt(item.from.text.length - 1);
            const firstChar = item.to.text.charAt(0);
            const connectionChar = lastChar === firstChar ? lastChar : `${lastChar}→${firstChar}`;
            
            historyDiv.innerHTML = `
                <div class="history-poems">
                    <div class="history-from">${item.from.text} (${item.from.author})</div>
                    <div class="history-to">→ ${item.to.text} (${item.to.author})</div>
                    <div style="font-size: 0.8rem; color: #666; margin-top: 2px;">
                        接龙字：${connectionChar} ${item.isCorrect ? '✓' : '✗'}
                    </div>
                </div>
                <div class="history-score" style="color: ${item.isCorrect ? '#48bb78' : '#e53e3e'}">
                    ${item.points > 0 ? '+' : ''}${item.points}
                </div>
            `;
            
            this.elements.historyList.appendChild(historyDiv);
        });
    }
    
    updateCurrentPoem() {
        if (!this.currentPoem) return;
        
        this.elements.currentPoem.innerHTML = `
            <div class="poem-text">${this.currentPoem.text}</div>
            <div class="poem-author">${this.currentPoem.author}</div>
        `;
        
        // 重置样式
        this.elements.currentPoem.className = 'current-poem';
    }
    
    updateDisplay() {
        this.elements.score.textContent = this.score;
        this.elements.combo.textContent = this.combo;
        this.updateDifficultyDisplay();
    }
    
    updateDifficultyDisplay() {
        const difficultyNames = {
            'easy': '简单',
            'medium': '中等',
            'hard': '困难'
        };
        this.elements.difficulty.textContent = difficultyNames[this.difficulty];
    }
    
    enableGameControls() {
        this.elements.poemInput.disabled = false;
        this.elements.submitBtn.disabled = false;
        this.elements.hintBtn.disabled = false;
        this.elements.startBtn.textContent = '游戏进行中';
        this.elements.startBtn.disabled = true;
    }
    
    disableGameControls() {
        this.elements.poemInput.disabled = true;
        this.elements.submitBtn.disabled = true;
        this.elements.hintBtn.disabled = true;
        this.elements.startBtn.textContent = '开始游戏';
        this.elements.startBtn.disabled = false;
        this.elements.poemInput.value = '';
        this.elements.poemInput.style.borderColor = '#e2e8f0';
    }
    
    showSuccess(message) {
        this.elements.currentPoem.classList.add('success');
        this.showMessage(message, 'success');
        
        setTimeout(() => {
            this.elements.currentPoem.classList.remove('success');
        }, 1000);
    }
    
    showError(message) {
        this.elements.currentPoem.classList.add('error');
        this.showMessage(message, 'error');
        
        setTimeout(() => {
            this.elements.currentPoem.classList.remove('error');
        }, 1000);
    }
    
    showMessage(message, type) {
        // 创建临时消息显示
        const messageDiv = document.createElement('div');
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            padding: 10px 20px;
            border-radius: 5px;
            color: white;
            font-weight: bold;
            z-index: 1000;
            animation: fadeInUp 0.3s ease;
            background: ${type === 'success' ? '#48bb78' : '#e53e3e'};
        `;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            document.body.removeChild(messageDiv);
        }, 2000);
    }
}

// 页面加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', () => {
    window.game = new PoetryGame();
    console.log('诗词接龙游戏已初始化');
    console.log('诗词数据库包含', POETRY_DATABASE.poems.length, '首诗词');
});