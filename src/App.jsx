import "./App.css";
import Counter from "./Counter";
import Team from "./Team";
import Users from "./Users";

function App() {
  // normal function
  // function handleClick() {
  //   alert("button clicked");
  // }
  // arrow function
  // const handleClick2 = () => {
  //   alert("button clicked 2");
  // };

  // const toDo = (num) => {
  //   alert(`Number = ${num + 10}`);
  // };

  return (
    <>
      <Users></Users>
      {/* <Team></Team> */}
      {/* <Counter></Counter> */}
      {/* <h1>React Core Concepts Part 2</h1> */}
      {/* <button onClick={handleClick}>Click Me</button> */}
      {/* <button onClick={handleClick2}>Click Me 2</button> */}
      {/* <button
        onClick={() => {
          alert("button clicked 3");
        }}
      >
        Click Me 3
      </button> */}
      {/* <button onClick={toDo(5)}>toDo</button> */}
      {/* <button
        onClick={() => {
          toDo(5);
        }}
      >
        toDo
      </button> */}
    </>
  );
}

export default App;
