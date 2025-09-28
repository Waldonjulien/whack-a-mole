import { createContext, useState, useContext } from "react";

const GameContext = createContext();

export function GameProvider({ children }) {
  const [restart, setRestart] = useState(false);
  const [start, setStart] = useState(false);
  const [score, setScore] = useState(0);

  const numberOfHoles = 9;

  function makeBoard() {
    const newBoard = Array(numberOfHoles).fill(false);
    let mole = Math.floor(Math.random() * numberOfHoles);
    newBoard[mole] = true;
    return newBoard;
  }

  const [gameBoard, setGameBoard] = useState(() => makeBoard());

  const whackMole = (holeIndex) => {
    if (gameBoard[holeIndex]) {
      setScore(score + 1);
      setGameBoard(makeBoard());
    }
  };

  const reset = () => {
    setScore(0);
    setRestart(true);
    setGameBoard(makeBoard());
    setRestart(false);
  };

  const value = {
    restart,
    start,
    score,
    gameBoard,
    setRestart,
    setStart,
    setScore,
    setGameBoard,
    whackMole,
    makeBoard,
    reset,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) throw Error("Game context must be used within GameProvider.");
  return context;
}

export default GameProvider;
