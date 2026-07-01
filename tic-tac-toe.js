const GameBoard = (() => {
  const rows = 3;
  const columns = 3;
  const board = [];

  for (let i = 0; i < rows; i++) {
    board[i] = [];
    for (let c = 0; c < columns; c++) {
      board[i].push([]);
    }
  }

  return {
    board,
  };
})();

function gamePlayer(name) {
  let playerName = name;
  let playerPoints = 0;
  const playerChoices = [];
  const getPlayerName = () => playerName;
  const addPlayerPoint = () => playerPoints++;
  const getPlayerPoints = () => playerPoints;
  const addPlayerChoice = (choice) => playerChoices.push(choice);
  const getPlayerChoices = () => playerChoices;
  return {
    getPlayerName,
    addPlayerPoint,
    getPlayerPoints,
    addPlayerChoice,
    getPlayerChoices,
  };
}

