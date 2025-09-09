import { createContext, useContext, useState } from "react";

const GameContext = createContext();

export function GameProvider({ children }) {
  const [restart, setRestart] = useState(false);
}
export default function startGame() {
  const { startGame } = useContext(GameContext);

  return (
    <>
      <section className="game-header">
        <h1> Whack a Mole</h1>
        <span>Score:() </span>
        <button>Reset Game</button>
      </section>

      <section>
        <div className="game-grid"></div>
      </section>
    </>
  );
}
