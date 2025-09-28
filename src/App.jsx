import Welcome from "./Welcome.jsx";
import GameBoard from "./GameBoard.jsx";
import Scoreboard from "./ScoreBoard.jsx";
import { GameProvider, useGame } from "./GameContext.jsx";

function AppContent() {
  const { start } = useGame();

  return (
    <main>
      <h1>Whack-a-Mole!</h1>
      {start && <Scoreboard />}
      {start ? <GameBoard /> : <Welcome />}
    </main>
  );
}

export default function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}
