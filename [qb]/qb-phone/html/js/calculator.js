const display = document.getElementById('calculator-display');

loadCalculator(); 

function loadCalculator() {
    display.value = '0';
}

function appendToDisplay(input) {
    // Stop the display from having multiple leading zeros
    if (display.value === '0') {
        display.value = '';
    }

    // Prevent input of multiple decimal points
    if (input === '.' && display.value.includes('.')) {
        return;
    }

    // If '.' is the first input, prepend '0'
    if (input === '.' && display.value === '') {
        display.value = '0';
    }

    // Prevent operators at the start or end of the display
    if (['+', '-', '*', '/'].includes(input)) {
        if (display.value === '' || ['+', '-', '*', '/'].includes(display.value.slice(-1))) {
            display.value = 0;
            return;
        }
    }

    display.value += input;
}

function clearDisplay() {
    display.value = '0';
}

function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}
