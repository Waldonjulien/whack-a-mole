function GameBoard() {
  const { gameBoard } = useBoard();
  return (
    <>
      <section className="game-header">
        <h1> Whack a Mole</h1>
        <span>Score: </span>
        <button>Reset Game</button>
      </section>

      <div className="game-board">
        <ul>
          <li className="hole"></li>
          <li className="hole"></li>
          <li className="hole"></li>
          <li className="hole"></li>
          <li className="hole"></li>
          <li className="hole"></li>
          <li className="hole"></li>
          <li className="hole"></li>
          <li className="hole"></li>
          <li className="mole"></li>
        </ul>
      </div>
    </>
  );
}

export default GameBoard;
