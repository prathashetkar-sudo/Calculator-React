import { useState } from 'react';
import './App.css';
import { calculate } from './utils/calculator';

function App() {
  const [display, setDisplay] = useState('0');
  const [previous, setPrevious] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waiting, setWaiting] = useState(false);
  const [history, setHistory] = useState('');

  function handleNumber(value) {
    if (waiting) {
      setDisplay(value);
      setWaiting(false);
    } else {
      setDisplay(display === '0' ? value : display + value);
    }
  }

  function handleOperator(value) {
    setPrevious(display);
    setOperator(value);
    setWaiting(true);
    setHistory(display + ' ' + value);
  }

  function handleEqual() {
    if (previous === null || operator === null) return;

    const result = calculate(previous, display, operator);
    setHistory(previous + ' ' + operator + ' ' + display + ' =');
    setDisplay(String(result));
    setPrevious(null);
    setOperator(null);
    setWaiting(true);
  }

  function handleClear() {
    setDisplay('0');
    setPrevious(null);
    setOperator(null);
    setHistory('');
    setWaiting(false);
  }

  function handleDelete() {
    if (waiting) return;
    setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
  }

  function handleDecimal() {
    if (waiting) {
      setDisplay('0.');
      setWaiting(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  }

  function handleClick(value) {
    if (value === 'C') handleClear();
    else if (value === 'DEL') handleDelete();
    else if (value === '=') handleEqual();
    else if (['+', '-', '×', '÷'].includes(value)) handleOperator(value);
    else if (value === '.') handleDecimal();
    else handleNumber(value);
  }

  return (
    <div className="calculator">
     <h1>Calculator</h1>

      <div className="display">
        <div className="history">{history}</div>
        <div className="result">{display}</div>
      </div>

      <div className="keypad">
        {['C', 'DEL', '÷', '×',
          '7', '8', '9', '-',
          '4', '5', '6', '+',
          '1', '2', '3', '=',
          '0', '.'].map((value) => (
          <button key={value} onClick={() => handleClick(value)}>
            {value}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;