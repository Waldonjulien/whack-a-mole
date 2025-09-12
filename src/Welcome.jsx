import GameBoard from "./GameBoard";

function Welcome({ onStart }) {
  <h1> Welcome to Whack A Mole</h1>;
  <p> THis is how to play </p>;
  <p>Click a Mole and earn 1 point each whack. </p>;
  <button onClick={GameBoard}> Play </button>;
}

export default Welcome;
