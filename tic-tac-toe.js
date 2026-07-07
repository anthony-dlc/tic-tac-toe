const gameBoard = (() => {
  let row = 3;
  let column = 3;
  const board = [];
  for (let r = 0; r < row; r++) {
    board[r] = [];
    for (let c = 0; c < column; c++) {
      board[r].push("");
    }
  }

  return board;
})();

function Player(name) {
  name = name;
  let playerSymbol;
  let playerPoints = 0;
  const setPlayerSymbol = (s) => {
    playerSymbol = s;
    return playerSymbol;
  };
  const showPlayerSymbol = () => playerSymbol;
  const addPlayerPoints = () => {
    playerPoints++;
    return playerPoints;
  };
  const showPlayerPoints = () => playerPoints;
  const showPlayerName = () => name;
  const executePlayerMove = (row, column, symbol, board) => {
    const validation = board[row][column] === "";
    if (validation) {
      board[row][column] = symbol;
      return true;
    } else {
      return false;
    }
  };

  return {
    name,
    setPlayerSymbol,
    showPlayerSymbol,
    addPlayerPoints,
    showPlayerPoints,
    showPlayerName,
    executePlayerMove,
  };
}

function win(board, PSymbol) {
  const address = [
    [board[0][0], board[0][1], board[0][2]],
    [board[1][0], board[1][1], board[1][2]],
    [board[2][0], board[2][1], board[2][2]],
    [board[0][0], board[1][0], board[2][0]],
    [board[0][1], board[1][1], board[2][1]],
    [board[0][2], board[1][2], board[2][2]],
    [board[0][0], board[1][1], board[2][2]],
    [board[0][2], board[1][1], board[2][0]],
  ];

  const winner = address.some((addressRow) =>
    addressRow.every((addressColumn) => addressColumn === PSymbol),
  );

  if (winner === true) {
    return true;
  } else {
    return false;
  }
}

function tie(board) {
  const gameTie = board.every((row) => row.every((column) => column !== ""));
  if (gameTie === true) {
    return true;
  } else {
    return false;
  }
}

function cleanBoard() {

    for (let r = 0; r < 3; r++) {
    gameBoard[r] = [];
    for (let c = 0; c < 3; c++) {
      gameBoard[r].push("");
    }
  }
}

function GameControls(name01, name02) {
  const board = gameBoard;
  const player01 = Player(name01);
  const player02 = Player(name02);

  player01.setPlayerSymbol("X");
  player02.setPlayerSymbol("O");

  const players = [player01, player02];

  let activePlayer = players[0];

  const switchPlayer = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };

  const playRound = (r, c) => {
    const activePlayerSymbol = activePlayer.showPlayerSymbol();
    console.log(`${activePlayer.name} "${activePlayerSymbol}" turns`);
    if (r >= 3 || c >= 3) {
      alert("Choose a row number between 0-2, and a column number between 0-2");
    } else {
      const playerMove = activePlayer.executePlayerMove(
        r,
        c,
        activePlayerSymbol,
        board,
      );

      if (playerMove === true) {
        const winner = win(board, activePlayerSymbol);
        if (winner === true) {
          console.log(board);
          activePlayer.addPlayerPoints();
          console.log(`${activePlayer.name} "${activePlayerSymbol}" has Won!`);
          console.log(
            `${activePlayer.name} ${activePlayer.showPlayerPoints()} Points`,
          );
          console.log(board);
          cleanBoard();
        } else {
          const gameTied = tie(board);
          if (gameTied === true) {
            console.log("Game Tied");
            console.log(board);
            console.log(gameTied);
            cleanBoard();
          } else {
            console.log(board);

            switchPlayer();
          }
        }
      } else {
        console.log("This position is occupied");
      }
    }
  };
  return { playRound };
}

