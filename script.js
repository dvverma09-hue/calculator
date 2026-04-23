const display = document.getElementById('display');

function appendValue(input) {
    if (display.innerText === "0" || display.innerText === "Error") {
        display.innerText = input;
    } else {
        display.innerText += input;
    }
}

function clearDisplay() {
    display.innerText = "0";
}

function deleteLast() {
    if (display.innerText.length > 1) {
        display.innerText = display.innerText.slice(0, -1);
    } else {
        display.innerText = "0";
    }
}

// New: Square Root logic
function calculateRoot() {
    const value = parseFloat(display.innerText);
    if (value < 0) {
        display.innerText = "Error";
    } else {
        display.innerText = Math.sqrt(value);
    }
}

// New: Percentage logic
function percentage() {
    const value = parseFloat(display.innerText);
    display.innerText = value / 100;
}

function calculate() {
    try {
        // eval handles the ** operator automatically for powers!
        display.innerText = eval(display.innerText);
    } catch (error) {
        display.innerText = "Error";
    }
}