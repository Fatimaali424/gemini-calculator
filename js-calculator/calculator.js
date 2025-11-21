const display = document.getElementById('display');
const buttons = document.querySelectorAll('.button');

let currentInput = '0';
let operator = null;
let previousInput = '';
let shouldResetDisplay = false;

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const buttonText = button.textContent;
        if (button.classList.contains('number')) {
            handleNumber(buttonText);
        } else {
            handleOperator(button.id);
        }
    });
});

function handleNumber(number) {
    if (shouldResetDisplay) {
        currentInput = '';
        shouldResetDisplay = false;
    }
    if (currentInput.includes('.') && number === '.') return;
    if (currentInput === '0' && number !== '.') {
        currentInput = number;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function handleOperator(op) {
    switch (op) {
        case 'add':
        case 'subtract':
        case 'multiply':
        case 'divide':
            if (currentInput === '' && previousInput === '') return;
            if (operator && !shouldResetDisplay) {
                calculate();
            }
            operator = op;
            previousInput = currentInput;
            shouldResetDisplay = true;
            break;
        case 'equals':
            calculate();
            break;
        case 'clear':
            clearDisplay();
            break;
        case 'delete':
            deleteLast();
            break;
        case 'decimal':
            handleNumber('.');
            break;
    }
}

function calculate() {
    if (previousInput === '' || currentInput === '' || operator === null) return;
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    switch (operator) {
        case 'add':
            result = prev + current;
            break;
        case 'subtract':
            result = prev - current;
            break;
        case 'multiply':
            result = prev * current;
            break;
        case 'divide':
            if (current === 0) {
                alert("Cannot divide by zero");
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    currentInput = result.toString();
    operator = null;
    previousInput = '';
    updateDisplay();
    shouldResetDisplay = true;
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    updateDisplay();
}

function deleteLast() {
    if (shouldResetDisplay) return;
    currentInput = currentInput.slice(0, -1);
    if (currentInput === '') {
        currentInput = '0';
    }
    updateDisplay();
}

function updateDisplay() {
    display.textContent = currentInput;
}
