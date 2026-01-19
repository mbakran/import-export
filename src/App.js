import covjek from "./Person";
import { sum } from "./Utility";
import { num1 as PRVI } from "./Utility";
import * as sve from "./Utility";
import { car } from "./Car";

function App() {
  return (
    <div>
      <p>{covjek.firstname}</p>
      <p>{sum(1, 2)}</p>
      <p>{PRVI}</p>
      <p>{sve.num2}</p>
      <p>{car.name}</p>
    </div>
  );
}

export default App;
