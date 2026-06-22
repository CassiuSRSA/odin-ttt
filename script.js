// Create and control Gameboard
const Gameboard = (() => {
  let board = ["", "", "", "", "", "", "", "", ""];

  const getBoard = () => board;

  const placeMark = (index, mark) => {
    if (board[index] !== "") return false;

    board[index] = mark;
    return true;
  };

  const reset = () => {
    board = ["", "", "", "", "", "", "", "", ""];
  };

  return {
    getBoard,
    placeMark,
    reset,
  };
})();

// Create player
const Player = (name, marker) => {
  return { name, marker };
};

// Control the game with the Gamecontroller
const GameController = (() => {
  const player1 = Player("Player 1", "X");
  const player2 = Player("Player 2", "O");

  let currentPlayer = player1;
  let gameOver = false;
  let statusMessage = `${currentPlayer.name}'s turn`;

  const switchPlayer = () => {
    currentPlayer = currentPlayer === player1 ? player2 : player1;

    statusMessage = `${currentPlayer.name}'s turn`;
  };

  const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = () => {
    const board = Gameboard.getBoard();

    return winningCombos.some((combo) => {
      const [a, b, c] = combo;

      return board[a] && board[a] === board[b] && board[a] === board[c];
    });
  };

  const checkTie = () => {
    return Gameboard.getBoard().every((cell) => cell !== "");
  };

  const playRound = (index) => {
    if (gameOver) return;

    const success = Gameboard.placeMark(index, currentPlayer.marker);

    if (!success) return;

    if (checkWinner()) {
      statusMessage = `${currentPlayer.name} wins!`;
      gameOver = true;
      return;
    }

    if (checkTie()) {
      statusMessage = "It's a tie!";
      gameOver = true;
      return;
    }

    switchPlayer();
  };

  const restart = () => {
    Gameboard.reset();

    currentPlayer = player1;
    gameOver = false;
    statusMessage = `${currentPlayer.name}'s turn`;
  };

  const getStatusMessage = () => statusMessage;

  return {
    playRound,
    restart,
    getStatusMessage,
  };
})();

// Control display
const DisplayController = (() => {
  const cells = document.querySelectorAll(".cell");
  const status = document.querySelector(".status");
  const restartBtn = document.querySelector("#restart-btn");

  const render = () => {
    const board = Gameboard.getBoard();

    cells.forEach((cell, index) => {
      cell.textContent = board[index];
    });

    status.textContent = GameController.getStatusMessage();
  };

  cells.forEach((cell) => {
    cell.addEventListener("click", () => {
      const index = Number(cell.dataset.index);

      GameController.playRound(index);
      render();
    });
  });

  restartBtn.addEventListener("click", () => {
    GameController.restart();
    render();
  });

  render();

  return { render };
})();
