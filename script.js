// Get the game board and message
let gameBoard = document.getElementById("gameBoard");
let message = document.getElementById("message");
let restartButton = document.getElementById("restartButton");

// Create a board with 6 rows and 3 columns
let board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
];

// Player X starts first
let currentPlayer = "X";

// Check if the game is finished
let gameOver = false;


// Create the game board
function createBoard() {

    gameBoard.innerHTML = "";

    // Create 18 spaces
    for (let row = 0; row < 6; row++) {

        for (let col = 0; col < 3; col++) {

            let cell = document.createElement("button");

            cell.classList.add("cell");

            // Save the row and column number
            cell.dataset.row = row;
            cell.dataset.col = col;

            // When a cell is clicked
            cell.addEventListener("click", function() {
                dropPiece(col);
            });

            gameBoard.appendChild(cell);
        }
    }
}


// Drop a piece into a column
function dropPiece(col) {

    // Do nothing if the game is over
    if (gameOver) {
        return;
    }

    // Start from the bottom of the column
    for (let row = 5; row >= 0; row--) {

        // Find an empty space
        if (board[row][col] === "") {

            // Place the current player's piece
            board[row][col] = currentPlayer;

            // Update the board
            updateBoard();

            // Check if the player wins
            if (checkWinner(row, col)) {

                message.textContent = "Player " + currentPlayer + " Wins!";
                gameOver = true;
                return;
            }

            // Check if the board is full
            if (checkDraw()) {

                message.textContent = "It's a Draw!";
                gameOver = true;
                return;
            }

            // Change to the other player
            if (currentPlayer === "X") {
                currentPlayer = "O";
            } else {
                currentPlayer = "X";
            }

            // Show whose turn it is
            message.textContent = "Player " + currentPlayer + "'s Turn";

            // Stop after placing one piece
            return;
        }
    }
}


// Show the pieces on the board
function updateBoard() {

    let cells = document.querySelectorAll(".cell");

    for (let row = 0; row < 6; row++) {

        for (let col = 0; col < 3; col++) {

            let index = row * 3 + col;

            cells[index].textContent = board[row][col];

            cells[index].classList.remove("X", "O");

            if (board[row][col] !== "") {
                cells[index].classList.add(board[row][col]);
            }
        }
    }
}


// Check if a player has connected three
function checkWinner(row, col) {

    let directions = [
        [0, 1],   // Horizontal
        [1, 0],   // Vertical
        [1, 1],   // Diagonal
        [1, -1]   // Other diagonal
    ];

    // Check each direction
    for (let i = 0; i < directions.length; i++) {

        let rowChange = directions[i][0];
        let colChange = directions[i][1];

        let count = 1;

        // Check one direction
        for (let step = 1; step < 3; step++) {

            let newRow = row + rowChange * step;
            let newCol = col + colChange * step;

            if (
                newRow >= 0 && newRow < 6 &&
                newCol >= 0 && newCol < 3 &&
                board[newRow][newCol] === currentPlayer
            ) {
                count++;
            } else {
                break;
            }
        }

        // Check the opposite direction
        for (let step = 1; step < 3; step++) {

            let newRow = row - rowChange * step;
            let newCol = col - colChange * step;

            if (
                newRow >= 0 && newRow < 6 &&
                newCol >= 0 && newCol < 3 &&
                board[newRow][newCol] === currentPlayer
            ) {
                count++;
            } else {
                break;
            }
        }

        // Three matching pieces means a winner
        if (count >= 3) {
            return true;
        }
    }

    return false;
}


// Check if every space is filled
function checkDraw() {

    for (let row = 0; row < 6; row++) {

        for (let col = 0; col < 3; col++) {

            if (board[row][col] === "") {
                return false;
            }
        }
    }

    return true;
}


// Restart the game
function restartGame() {

    board = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""],
        ["", "", ""],
        ["", "", ""],
        ["", "", ""]
    ];

    currentPlayer = "X";
    gameOver = false;

    message.textContent = "Player X's Turn";

    createBoard();
}


// Restart button
restartButton.addEventListener("click", restartGame);


// Start the game
createBoard();
