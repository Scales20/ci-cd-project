import './App.css';
import { useState } from 'react';

function App() {
  const [number1, setNumber1] = useState(null);
  const [number2, setNumber2] = useState(null);
  const [number3, setNumber3] = useState(null);
  const [number4, setNumber4] = useState(null);
  const [number5, setNumber5] = useState(null);
  const [number6, setNumber6] = useState(null);
  const [number7, setNumber7] = useState(null);
  const [number8, setNumber8] = useState(null);
  const [additionResult, setAdditionResult] = useState("");
  const [subtractionResult, setSubtractionResult] = useState("");
  const [multiplicationResult, setMultiplicationResult] = useState("");
  const [divisionResult, setDivisionResult] = useState("");

  const handleAddition = () => {
    let sum = number1 + number2;
    setAdditionResult(sum);
  }

  const handleSubtraction = () => {
    let sum = number3 - number4;
    setSubtractionResult(sum);
  }

  const handleMultiplication = () => {
    let sum = number5 * number6;
    setMultiplicationResult(sum);
  }

  const handleDivision = () => {
    let sum = 0;
    if (number8 !== 0 && number8 !== null) {
      sum = number7 / number8;
    } else {
      sum = 0;
    }
    setDivisionResult(sum);
  }

  return (
    <div className="App">
      <h1>Calculation app</h1>

      <p>This app functions as a simple calculator, which allows basic arithmetic; more advanced functions, such as squaring, cubing, tetration, etc., and the n<sup>th</sup> root of numbers, will be implemented later on.</p>

      <b>Addition:</b>
      <form id="addition">
        <input id="number1Addition" data-testid="number1Addition" onChange={e => setNumber1(Number(e.target.value))} type="text"></input>

        <input id="number2Addition" data-testid="number2Addition" onChange={e => setNumber2(Number(e.target.value))} type="text"></input>
      </form>
      <button id="additionButton" data-testid="additionButton" onClick={handleAddition}>Calculate</button>
      <div id="additionResult" data-testid="additionResult">Result: {additionResult}</div>

      <br />
      <b>Subtraction:</b>
      <form id="subtraction">
        <input id="number1Subtraction" onChange={e => setNumber3(Number(e.target.value))} type="text"></input>

        <input id="number2Subtraction" onChange={e => setNumber4(Number(e.target.value))} type="text"></input>
      </form>
      <button id="subtractionButton" onClick={handleSubtraction}>Calculate</button>
      <div id="subtractionResult">Result: {subtractionResult}</div>

      <br />
      <b>Multiplication:</b>
      <form id="multiplication">
        <input id="number1Multiplication" onChange={e => setNumber5(Number(e.target.value))} type="text"></input>

        <input id="number2Multiplication" onChange={e => setNumber6(Number(e.target.value))} type="text"></input>
      </form>
      <button id="multiplicationButton" onClick={handleMultiplication}>Calculate</button>
      <div id="multiplicationResult">Result: {multiplicationResult}</div>

      <br />
      <b>Division:</b>
      <form id="division">
        <input id="number1Division" data-testid="number1Division" onChange={e => setNumber7(Number(e.target.value))} type="text"></input>

        <input id="number2Division" data-testid="number2Division" onChange={e => setNumber8(Number(e.target.value))} type="text"></input>
      </form>
      <button id="divisionButton" data-testid="divisionButton" onClick={handleDivision}>Calculate</button>
      <div id="divisionResult">Result: {divisionResult}</div>
    </div>
  );
}

export default App;
