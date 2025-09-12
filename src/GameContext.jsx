import { createContext, useContext, useState } from "react";

const GameContext = createContext();

export function GameProvider({ children }) {
  const [restart, setRestart] = useState(false);
}
export default function startGame() {
  const { start, setStart } = useContext(GameContext);
  const { score, setScore } = useState(0);

  return ();
}