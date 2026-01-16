// Game state
let balance = 1000;
let currentBet = 10;
let isSpinning = false;

// Symbols for the slots
const symbols = ['🍒', '🍋', '🍊', '💎', '⭐', '🎰'];

// Payout multipliers
const payouts = {
    '🍒🍒🍒': 3,
    '🍋🍋🍋': 3,
    '🍊🍊🍊': 3,
    '💎💎💎': 10,
    '⭐⭐⭐': 5,
    '🎰🎰🎰': 20
};

// Initialize game
document.addEventListener('DOMContentLoaded', () => {
    loadBalance();
    setupEventListeners();
    updateDisplay();
});

// Load balance from localStorage
function loadBalance() {
    const savedBalance = localStorage.getItem('casinoBalance');
    if (savedBalance) {
        balance = parseInt(savedBalance);
    }
}

// Save balance to localStorage
function saveBalance() {
    localStorage.setItem('casinoBalance', balance.toString());
}

// Setup event listeners
function setupEventListeners() {
    // Bet amount buttons
    document.querySelectorAll('.bet-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const amount = parseInt(btn.dataset.amount);
            setBetAmount(amount);
            document.querySelectorAll('.bet-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Custom bet input
    document.getElementById('betAmount').addEventListener('input', (e) => {
        const amount = parseInt(e.target.value) || 1;
        setBetAmount(Math.min(Math.max(amount, 1), balance));
    });

    // Spin button
    document.getElementById('spinBtn').addEventListener('click', spin);
}

// Set bet amount
function setBetAmount(amount) {
    currentBet = Math.min(Math.max(amount, 1), balance);
    document.getElementById('betAmount').value = currentBet;
    updateDisplay();
}

// Update display
function updateDisplay() {
    document.getElementById('balance').textContent = balance;
    document.getElementById('spinBtn').disabled = isSpinning || balance < currentBet || currentBet < 1;
}

// Spin the reels
function spin() {
    if (isSpinning || balance < currentBet) return;

    isSpinning = true;
    balance -= currentBet;
    saveBalance();
    updateDisplay();

    // Clear previous result
    const resultMessage = document.getElementById('resultMessage');
    resultMessage.textContent = '';
    resultMessage.className = 'result-message';

    // Spin animation
    const reels = ['reel1', 'reel2', 'reel3'];
    const spinDuration = 2000; // 2 seconds
    const spinInterval = 100; // Change symbol every 100ms

    reels.forEach((reelId, index) => {
        const reel = document.getElementById(reelId);
        reel.classList.add('spinning');
        
        // Randomly change symbols during spin
        const spinIntervalId = setInterval(() => {
            const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
            reel.querySelector('.symbol').textContent = randomSymbol;
        }, spinInterval);

        // Stop spinning after delay
        setTimeout(() => {
            clearInterval(spinIntervalId);
            reel.classList.remove('spinning');
        }, spinDuration + (index * 200)); // Stagger the stops
    });

    // Determine result after spin
    setTimeout(() => {
        const results = [];
        reels.forEach(reelId => {
            const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
            document.getElementById(reelId).querySelector('.symbol').textContent = randomSymbol;
            results.push(randomSymbol);
        });

        checkWin(results);
        isSpinning = false;
        updateDisplay();
    }, spinDuration + 600);
}

// Check if player won
function checkWin(results) {
    const resultString = results.join('');
    const resultMessage = document.getElementById('resultMessage');
    
    // Check for exact match
    if (payouts[resultString]) {
        const winAmount = currentBet * payouts[resultString];
        balance += winAmount;
        saveBalance();
        resultMessage.textContent = `🎉 You won ${winAmount} coins! (${payouts[resultString]}x)`;
        resultMessage.className = 'result-message win';
        updateDisplay();
        return;
    }

    // Check for two matching symbols
    if (results[0] === results[1] || results[1] === results[2] || results[0] === results[2]) {
        resultMessage.textContent = 'Close! Try again!';
        resultMessage.className = 'result-message';
        return;
    }

    // No win
    resultMessage.textContent = 'No win this time. Try again!';
    resultMessage.className = 'result-message lose';
}

