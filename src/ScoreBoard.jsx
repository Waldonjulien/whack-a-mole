import { useGame } from "./GameContext.jsx";

export default function Scoreboard() {
  const { score, reset } = useGame();

  return (
    <div className="scoreboard">
      <h2>Score: {score}</h2>
      <button onClick={reset}>Restart</button>
    </div>
  );
}
