let display = document.getElementById('display');

function appendToDisplay(value) {
    if (display.value === '0' && value !== '.' && isNaN(value)) {
        return;
    }
    
    if (display.value === '0' && !isNaN(value)) {
        display.value = value;
    } else {
        display.value += value;
    }
}

function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
        setTimeout(() => {
            display.value = '0';
        }, 1500);
    }
}

function clearDisplay() {
    display.value = '0';
}