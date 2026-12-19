import { useState } from "react";
import handleCalculatorInserts from "./scripts/handleCalculatorInserts.js";
import { Container, Content, Grid } from "./styles";
import Input from "./components/Input";
import Button from "./components/Button";

const App = () => {
  const [currentNumber, setCurrentNumber] = useState("0");
  const [lastResult, setLastResult] = useState(null);
  const handleNumberClick = (current) => {
    setCurrentNumber((prev) =>
      handleCalculatorInserts(prev, current, lastResult)
    );
  };

  const handleClear = () => {
    setCurrentNumber("0");
    setLastResult(null);
  };

  const handleCalculate = () => {
    try {
      const result = eval(
        currentNumber
          .replace(/x/g, "*")
          .replace(/–/g, "-")
          .replace(/\+/g, "+")
          .replace(/\//g, "/"),
      );
      setLastResult(String(result));
      setCurrentNumber(String(result));
    } catch (error) {
      setCurrentNumber("Error");
    }
  };

  return (
    <Container className="App">
      <Content>
        <Input value={currentNumber} />
        <Grid>
          <Button
            label="7"
            onClick={() => handleNumberClick("7")}
          />
          <Button
            label="8"
            onClick={() => handleNumberClick("8")}
          />
          <Button
            label="9"
            onClick={() => handleNumberClick("9")}
          />
          <Button
            label="/"
            onClick={() => handleNumberClick("/")}
          />
          <Button
            label="4"
            onClick={() => handleNumberClick("4")}
          />
          <Button
            label="5"
            onClick={() => handleNumberClick("5")}
          />
          <Button
            label="6"
            onClick={() => handleNumberClick("6")}
          />
          <Button
            label="x"
            onClick={() => handleNumberClick("x")}
          />
          <Button
            label="1"
            onClick={() => handleNumberClick("1")}
          />
          <Button
            label="2"
            onClick={() => handleNumberClick("2")}
          />
          <Button
            label="3"
            onClick={() => handleNumberClick("3")}
          />
          <Button
            label="–"
            onClick={() => handleNumberClick("–")}
          />
          <Button label="C" onClick={() => handleClear()} />
          <Button
            label="0"
            onClick={() => handleNumberClick("0")}
          />
          <Button label="=" onClick={() => handleCalculate()} />
          <Button
            label="+"
            onClick={() => handleNumberClick("+")}
          />
        </Grid>
      </Content>
    </Container>
  );
};

export default App;
