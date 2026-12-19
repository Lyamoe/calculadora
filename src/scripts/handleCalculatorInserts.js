const operators = ["+", "x", "–", "/"];

export default function handleCalculatorInserts(
  currentString,
  currentInput,
  lastResult,
) {
  let isOperator = operators.includes(currentInput);

  if (
    operators.includes(currentString.substr(currentString.length - 1)) &&
    isOperator
  ) {
    // switch operator: lastWasOperator && isOperator
    const newString = currentString.slice(0, -1) + currentInput;
    return newString;
  } else if (currentString === "Error") {
    if (isOperator) {
      return "0" + currentInput;
    }
    return currentInput;
  } else if (currentString === lastResult) {
    if (isOperator) {
      return lastResult + currentInput;
    }
    return currentInput;
  } else if (currentString === "0") {
    if (isOperator) {
      return "0" + currentInput;
    }
    return currentInput;
  } else {
    // normal insert: prev + currentInput
    return currentString + currentInput;
  }
}
