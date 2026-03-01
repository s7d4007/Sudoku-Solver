function getBoardValues() {
    const cells = document.querySelectorAll('.cell');
    const board = [];
    for (let i = 0; i < 9; i++) {
        board[i] = [];
        for (let j = 0; j < 9; j++) {
            const val = cells[i * 9 + j].value;
            board[i][j] = val ? parseInt(val) : 0;
        }
    }
    return board;
}

function setBoardValues(board, userInputs) {
    const cells = document.querySelectorAll('.cell');
    for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
            const cell = cells[i * 9 + j];
            cell.value = board[i][j] ? board[i][j] : '';
            if (userInputs && userInputs[i][j]) {
                cell.classList.add('user-input');
            } else {
                cell.classList.remove('user-input');
            }
        }
    }
}

function getUserInputs() {
    const cells = document.querySelectorAll('.cell');
    const userInputs = [];
    for (let i = 0; i < 9; i++) {
        userInputs[i] = [];
        for (let j = 0; j < 9; j++) {
            userInputs[i][j] = cells[i * 9 + j].value ? true : false;
        }
    }
    return userInputs;
}

function clearBoard() {
    setBoardValues(Array(9).fill().map(() => Array(9).fill('')), null);
}

function solveSudoku() {
    const board = getBoardValues();
    const userInputs = getUserInputs();
    if (solve(board)) {
        setBoardValues(board, userInputs);
    } else {
        alert('No solution exists for the given Sudoku.');
    }
}

function isValid(board, row, col, num) {
    for (let x = 0; x < 9; x++) {
        if (board[row][x] === num || board[x][col] === num) return false;
    }
    const startRow = row - row % 3, startCol = col - col % 3;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (board[startRow + i][startCol + j] === num) return false;
        }
    }
    return true;
}

function solve(board) {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (board[row][col] === 0) {
                for (let num = 1; num <= 9; num++) {
                    if (isValid(board, row, col, num)) {
                        board[row][col] = num;
                        if (solve(board)) return true;
                        board[row][col] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}

window.sudokuInit = function() {
    const board = document.getElementById('sudoku-board');
    board.innerHTML = '';
    for (let i = 0; i < 81; i++) {
        const cell = document.createElement('input');
        cell.type = 'text';
        cell.inputMode = 'numeric';
        cell.pattern = '[1-9]?';
        cell.maxLength = 1;
        cell.className = 'cell';
        cell.setAttribute('aria-label', `Row ${Math.floor(i/9)+1}, Column ${(i%9)+1}`);
        cell.setAttribute('tabindex', '0');
        cell.setAttribute('placeholder', '');
        cell.style.animation = `fadeIn 0.7s ease ${(i%9)*0.03 + Math.floor(i/9)*0.03}s both`;
        cell.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                let val = parseInt(cell.value) || 0;
                if (e.key === 'ArrowUp') {
                    val = val < 9 ? val + 1 : 1;
                } else {
                    val = val > 1 ? val - 1 : 9;
                }
                cell.value = val;
                e.preventDefault();
            } else if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key.length === 1 && !/[1-9]/.test(e.key)) {
                e.preventDefault();
            }
        });
        board.appendChild(cell);
    }
    document.getElementById('solve-btn').addEventListener('click', solveSudoku);
    document.getElementById('clear-btn').addEventListener('click', clearBoard);
    const style = document.createElement('style');
    style.innerHTML = '@keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }';
    document.head.appendChild(style);
}
