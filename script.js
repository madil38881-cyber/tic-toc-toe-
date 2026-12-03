
let currentPlayer = "X";

let gameOver = false;

let board = ["", "", "", "", "", "", "", "", ""];

const cells = document.querySelectorAll(".cell");

const status = document.getElementById("status");

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function makeMove(index) {

    if (board[index] !== "" || gameOver) {
        return;
    }

    board[index] = currentPlayer;

    cells[index].innerText = currentPlayer;

    if (checkWinner()) {

        status.innerText = "Player " + currentPlayer + " Wins!";

        gameOver = true;

        return;
    }

    if (!board.includes("")) {

        status.innerText = "It's a Draw!";

        gameOver = true;

        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    status.innerText = "Player " + currentPlayer + "'s Turn";
}

function checkWinner() {

    for (let pattern of winningPatterns) {

        let [a, b, c] = pattern;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            return true;
        }
    }

    return false;
}

function resetGame() {

    currentPlayer = "X";

    gameOver = false;

    board = ["", "", "", "", "", "", "", "", ""];

    cells.forEach(cell => {
        cell.innerText = "";
    });

    status.innerText = "Player X's Turn";
}
