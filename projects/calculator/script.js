const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let expression = '';

function updateDisplay(value) {
  display.textContent = value || '0';
}

function isOperator(char) {
  return ['+', '-', '*', '/', '%'].includes(char);
}

function appendValue(val) {
  const lastChar = expression.slice(-1);

  // Prevent starting with an operator other than '-'
  if (!expression && isOperator(val) && val !== '-') {
    return;
  }

  // Prevent two operators in a row (replace previous operator instead)
  if (isOperator(lastChar) && isOperator(val)) {
    expression = expression.slice(0, -1) + val;
    updateDisplay(expression);
    return;
  }

  // Prevent multiple decimal points in the current number segment
  if (val === '.') {
    const parts = expression.split(/[+\-*/%]/);
    const currentNumber = parts[parts.length - 1];
    if (currentNumber.includes('.')) {
      return;
    }
  }

  expression += val;
  updateDisplay(expression);
}

function clearAll() {
  expression = '';
  updateDisplay('0');
}

function deleteLast() {
  expression = expression.slice(0, -1);
  updateDisplay(expression || '0');
}

function calculateResult() {
  if (!expression) return;

  // Avoid trailing operator
  let cleanExpr = expression;
  while (isOperator(cleanExpr.slice(-1))) {
    cleanExpr = cleanExpr.slice(0, -1);
  }
  if (!cleanExpr) return;

  try {
    const result = Function(`"use strict"; return (${cleanExpr})`)();

    if (typeof result !== 'number' || !Number.isFinite(result)) {
      updateDisplay('Error');
      expression = '';
      return;
    }

    // Avoid floating point noise like 0.30000000000000004
    const formatted = Number(result.toPrecision(10)).toString();
    expression = formatted;
    updateDisplay(expression);
  } catch {
    updateDisplay('Error');
    expression = '';
  }
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;
    const value = button.dataset.value;

    if (action === 'clear') {
      clearAll();
    } else if (action === 'delete') {
      deleteLast();
    } else if (action === 'calculate') {
      calculateResult();
    } else if (value) {
      appendValue(value);
    }
  });
});