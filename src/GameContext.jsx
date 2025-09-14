import { createContext } from "react";

export const GameContext = createContext();

const GameProvider = ({ childern }) => {
  const { restart, setRestart } = useState(false);
  const { start, setStart } = useState(false);
  const { score, setScore } = useState(0);
  const { gameBoard, setGameBoard } = useState(makeField);

  const value = {
    restart,
    start,
    score,
    gameBoard,
    setRestart,
    setStart,
    setScore,
    setGameBoard,
  };

  function makeField() {
    const score = 0;

    const randomHole = () => {
      const holes = document.querySelectorAll(".hole");
      holes.forEach((hole) => {
        hole.classList.remove("mole");
      });
      let randomMoleHole = holes[Math.floor(Math.random() * holes.length)];
      randomHole.classList.add("mole");

      const whackMole = (mole) => {
        randomHole.addEventListener("click", (mole) => {
          setScore(score + 1);
          randomHole.classList.remove("mole");
        });
      };
      return randomMoleHole;
    };
  }

  return <GameContext.Provider value={value}>{childern}</GameContext.Provider>;
};
export default GameProvider;

// currently not using changes in state to trigger re-render after whacking the mole - needs fixing
