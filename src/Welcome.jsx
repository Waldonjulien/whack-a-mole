import { useGame } from "./GameContext.jsx";

function Welcome() {
  const { setStart, makeBoard, setGameBoard } = useGame();

  const handleStartGame = () => {
    setGameBoard(makeBoard());
    setStart(true);
  };

  return (
    <div className="welcome">
      <h1>Welcome to Whack A Mole</h1>
      <p>This is how to play:</p>
      <p>Click a Mole and earn 1 point each whack.</p>
      <button onClick={handleStartGame}>Play</button>
    </div>
  );
}

export default Welcome;
