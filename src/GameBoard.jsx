import { useGame } from "./GameContext.jsx";

function GameBoard() {
  const { gameBoard, whackMole } = useGame();

  return (
    <ul className="game-board">
      {gameBoard.map((hasMole, i) => (
        <li
          key={i}
          className={hasMole ? "mole" : "hole"}
          onClick={() => whackMole(i)}
        ></li>
      ))}
    </ul>
  );
}

export default GameBoard;
