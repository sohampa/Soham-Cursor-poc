const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');

let currentValue = '0';
let previousValue = '';
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
  resultEl.textContent = formatDisplay(currentValue);
  expressionEl.textContent = previousValue && operator
    ? `${previousValue} ${operator}`
    : '';
}

function formatDisplay(value) {
  const num = parseFloat(value);
  if (isNaN(num)) return '0';
  if (value.length > 12) {
    return num.toExponential(4);
  }
  return value;
}

function inputNumber(num) {
  if (shouldResetDisplay) {
    currentValue = num;
    shouldResetDisplay = false;
  } else {
    if (currentValue === '0' && num !== '.') {
      currentValue = num;
    } else {
      currentValue += num;
    }
  }
  updateDisplay();
}

function inputDecimal() {
  if (shouldResetDisplay) {
    currentValue = '0.';
    shouldResetDisplay = false;
  } else if (!currentValue.includes('.')) {
    currentValue += '.';
  }
  updateDisplay();
}

function setOperator(op) {
  if (operator !== null && !shouldResetDisplay) {
    calculate();
  }
  previousValue = currentValue;
  operator = op;
  shouldResetDisplay = true;
  updateDisplay();
}

function calculate() {
  if (operator === null || previousValue === '') return;

  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);

  if (isNaN(prev) || isNaN(current)) return;

  let result;
  switch (operator) {
    case '+':
      result = prev + current;
      break;
    case '−':
    case '-':
      result = prev - current;
      break;
    case '×':
      result = prev * current;
      break;
    case '÷':
      result = current === 0 ? NaN : prev / current;
      break;
    default:
      return;
  }

  if (isNaN(result)) {
    currentValue = 'Error';
  } else {
    currentValue = String(result);
    if (currentValue.length > 12) {
      currentValue = result.toExponential(6);
    }
  }

  previousValue = '';
  operator = null;
  shouldResetDisplay = true;
  updateDisplay();
}

function clear() {
  currentValue = '0';
  previousValue = '';
  operator = null;
  shouldResetDisplay = false;
  updateDisplay();
}

function toggleSign() {
  if (currentValue === '0' || currentValue === 'Error') return;
  currentValue = currentValue.startsWith('-')
    ? currentValue.slice(1)
    : '-' + currentValue;
  updateDisplay();
}

function percent() {
  const num = parseFloat(currentValue);
  if (isNaN(num)) return;
  currentValue = String(num / 100);
  updateDisplay();
}

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;
    const value = btn.dataset.value;

    switch (action) {
      case 'number':
        inputNumber(value);
        break;
      case 'decimal':
        inputDecimal();
        break;
      case 'operator':
        setOperator(value);
        break;
      case 'equals':
        calculate();
        break;
      case 'clear':
        clear();
        break;
      case 'toggle':
        toggleSign();
        break;
      case 'percent':
        percent();
        break;
    }
  });
});

updateDisplay();
