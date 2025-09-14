import {} from "react";
import Welcome from "./Welcome.jsx";
import GameBoard from "./GameBoard.jsx";
import { GameContext } from "./GameContext.js";
export default function App() {
  return (
    <>
      <Welcome />
      <GameBoard />
      );
    </>
  );
}
