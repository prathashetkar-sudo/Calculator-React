export function calculate(firstNumber, secondNumber, operator) {
  const num1 = Number(firstNumber);
  const num2 = Number(secondNumber);

  switch (operator) {
    case '+':
      return num1 + num2;

    case '-':
      return num1 - num2;

    case '×':
      return num1 * num2;

    case '÷':
      if (num2 === 0) {
        return 'Cannot divide by zero';
      }
      return num1 / num2;

    default:
      return secondNumber;
  }
}