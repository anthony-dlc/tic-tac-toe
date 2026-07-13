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

function GameControls(name01, name02) {
  const board = gameBoard;
  let player01 = Player(name01);
  let player02 = Player(name02);

  let playerHadMove = false;
  let playerHadWin = false;
  let gameWasTied = false;

  player01.setPlayerSymbol("X");
  player02.setPlayerSymbol("O");

  const tie = (board) => {
    const gameTie = board.every((row) => row.every((column) => column !== ""));
    if (gameTie === true) {
      return true;
    } else {
      return false;
    }
  };

  const cleanBoard = () => {
    for (let r = 0; r < 3; r++) {
      gameBoard[r] = [];
      for (let c = 0; c < 3; c++) {
        gameBoard[r].push("");
      }
    }
  };

  const win = (board, PSymbol) => {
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
  };

  const players = [player01, player02];

  let activePlayer = players[0];

  const switchPlayer = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };

  const playRound = (r, c) => {
    const activePlayerSymbol = activePlayer.showPlayerSymbol();
    console.log(`${activePlayer.name} "${activePlayerSymbol}" turns`);
    const playerMove = activePlayer.executePlayerMove(
      r,
      c,
      activePlayerSymbol,
      board,
    );

    if (playerMove === true) {
      playerHadMove = true;
      const winner = win(board, activePlayerSymbol);
      if (winner === true) {
        playerHadWin = true;
        // console.log(board);
        activePlayer.addPlayerPoints();
        // console.log(`${activePlayer.name} "${activePlayerSymbol}" has Won!`);
        //  console.log(
        //   `${activePlayer.name} ${activePlayer.showPlayerPoints()} Points`,
        // );
        // console.log(board);
        cleanBoard();
      } else {
        const gameTied = tie(board);
        if (gameTied === true) {
          gameWasTied = true;
          // console.log("Game Tied");
          // console.log(board);
          // console.log(gameTied);
          cleanBoard();
        } else {
          // console.log(board);

          switchPlayer();
        }
      }
    } else {
      // console.log("This position is occupied");
      // // alert("This move is invalid");
    }
  };
  const showPlayersArray = () => players;
  const verifyActivePlayer = () => activePlayer;
  const verifyPlayerHadMove = () => playerHadMove;
  const verifyPlayerHadWin = () => playerHadWin;
  const verifyGameWasTied = () => gameWasTied;
  const verifyBoard = () => board;
  const changePlayerHadMove = () => (playerHadMove = false);
  const changePlayerHadWin = () => (playerHadWin = false);
  const changeGameWasTied = () => (gameWasTied = false);
  const resetGame = () => {
    cleanBoard();
    player01 = "";
    player02 = "";
  };
  const restartBoard = () => {
    cleanBoard();
  };

  return {
    playRound,
    showPlayersArray,
    verifyActivePlayer,
    verifyPlayerHadMove,
    verifyPlayerHadWin,
    verifyGameWasTied,
    verifyBoard,
    changePlayerHadMove,
    changePlayerHadWin,
    changeGameWasTied,
    resetGame,
    restartBoard,
  };
}

const displayControls = (() => {
  const formContainer = document.querySelector(".form-container");
  const player01 = document.querySelector("#player01");
  const player02 = document.querySelector("#player02");
  const btnStartGame = document.querySelector(".start-game");
  const btnResetGame = document.querySelector(".reset-game");
  const btnRestartGame = document.querySelector(".restart-game");
  const showPlayersContainer = document.querySelector(".show-players");
  const showPlayer01 = document.createElement("p");
  const showPlayer02 = document.createElement("p");
  const playerTurnContainer = document.querySelector(".player-turn");
  const boardCellsContainer = document.querySelector(".display-board");

  let game;
  let playersArray;
  let displayBoard;
  let disableAllCells = false;
  let activePlayer;

  const displayAllElements = () => {
    showPlayersContainer.style.display = "grid";
    playerTurnContainer.style.display = "block";
    boardCellsContainer.style.display = "grid";
    btnResetGame.style.display = "block";
    btnRestartGame.style.display = "block";
  };

  const disableAllElements = () => {
    showPlayersContainer.style.display = "none";
    playerTurnContainer.style.display = "none";
    boardCellsContainer.style.display = "none";
    btnResetGame.style.display = "none";
    btnRestartGame.style.display = "none";
  };

  const disableCells = () => {
    const cells = document.querySelectorAll(".cell");
    cells.forEach((cell) => (cell.disable = true));
  };

  const clearInputs = () => {
    player01.value = "";
    player02.value = "";
  };

  const showPlayersAndPoints = () => {
    showPlayer01.textContent = `${playersArray[0].name} ${playersArray[0].showPlayerPoints()}`;
    showPlayer02.textContent = `${playersArray[1].name} ${playersArray[1].showPlayerPoints()}`;

    showPlayersContainer.prepend(showPlayer01);
    showPlayersContainer.append(showPlayer02);

    const removePlayers = () => {
      showPlayer01.remove();
      showPlayer02.remove();
    };

    return { removePlayers };
  };

  const showActivePlayerTurn = () => {
    const activePlayer = game.verifyActivePlayer();
    playerTurnContainer.textContent = `${activePlayer.name} ${activePlayer.showPlayerSymbol()} turn`;
  };

  const showBoard = () => {
    displayBoard.forEach((row, indexRow) => {
      row.forEach((column, indexColumn) => {
        const cell = document.createElement("button");
        cell.classList.add("cell");
        cell.addEventListener("click", () => {
          if (disableAllCells === true) {
            disableCells();
          } else {
            executeMove(indexRow, indexColumn, cell);
          }
        });
        boardCellsContainer.append(cell);
      });
    });

    const removeCellContent = () => {
      const cells = document.querySelectorAll(".cell");
      cells.forEach((cell) => {
        cell.remove();
      });
    };

    return { removeCellContent };
  };

  const executeMove = (r, c, playerCell) => {
    const activePlayer = game.verifyActivePlayer();
    game.playRound(r, c);
    const validPlayerMove = game.verifyPlayerHadMove();
    if (validPlayerMove === true) {
      game.changePlayerHadMove();
      playerCell.textContent = activePlayer.showPlayerSymbol();
      const validPlayerWinner = game.verifyPlayerHadWin();
      if (validPlayerWinner === true) {
        game.changePlayerHadWin();

        showPlayersAndPoints();
        disableAllCells = true;
        playerTurnContainer.textContent = `${activePlayer.name} ${activePlayer.showPlayerSymbol()} win this round!!`;
      } else {
        const validGameTie = game.verifyGameWasTied();
        if (validGameTie === true) {
          game.changeGameWasTied();
          // alert("Game was tied");
          disableAllCells = true;
          playerTurnContainer.textContent = `Tied Game!!`;
        } else {
          showActivePlayerTurn();
        }
      }
    } else {
      alert("This place is occupied");
    }
  };

  btnStartGame.addEventListener("click", () => {
    if (player01.value !== "" && player02.value !== "") {
      formContainer.style.display = "none";
      game = GameControls(player01.value, player02.value);
      playersArray = game.showPlayersArray();
      displayBoard = game.verifyBoard();
      activePlayer = game.verifyActivePlayer();
      displayAllElements();
      showPlayersAndPoints();
      showActivePlayerTurn();
      showBoard();
      clearInputs();
    } else {
      alert("Fill all campus");
      if (player01.value === "") {
        player01.focus();
        console.log("Este es player01 vacio");
      } else {
        player02.focus();
        console.log("Este es player02 vacio");
      }
    }
  });

  btnResetGame.addEventListener("click", () => {
    game.resetGame();
    disableAllElements();
    disableAllCells = false;
    const removeShowPlayers = showPlayersAndPoints();
    const removeBoardContent = showBoard();
    removeShowPlayers.removePlayers();
    removeBoardContent.removeCellContent();
    formContainer.style.display = "grid";
    showActivePlayerTurn();
  });

  btnRestartGame.addEventListener("click", () => {
    game.restartBoard();
    disableAllCells = false;
    const removeBoardContent = showBoard();
    removeBoardContent.removeCellContent();
    showBoard();
    showActivePlayerTurn();
  });
})();
