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

// console.log(GameBoard.board);
