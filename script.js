const display = document.getElementById('display');// Reference to the display element
const memIndicator = document.getElementById('mem-indicator');// Reference to memory indicator element
let shouldResetDisplay = false; // Flag to indicate if display should be reset on next number input
let memoryValue = 0; // Memory storage
// Current length of display value
// --- Display Update Functions ---
function updateFontSize() {
    const length = display.value.length;
    //Reset font size classes

    if (length >= 11) {
        display.style.fontSize = '1.3rem';
    } //Apply small font for long numbers
    else if (length >= 8) {
        display.style.fontSize = '1.8rem';
    }
    else
        display.style.fontSize = '2.5rem';//Apply medium font for medium length numbers
}



function appendToDisplay(input) {
    // Check if input is a number to decide if we should reset
    if (!isNaN(input)) {
        appendNumber(input);
    } else {
        appendOperator(input);
    }
}

// --- Keyboard Event Listener ---

document.addEventListener('keydown', (event) => {
    const key = event.key;

    // Numbers 0-9 and Decimal
    if (/[0-9]/.test(key) || key === '.') {
        appendNumber(key);
    }
    // Operators
    else if (['+', '-', '*', '/', '%'].includes(key)) {
        appendOperator(key);
    }
    // Enter or Equals key for calculation
    else if (key === 'Enter' || key === '=') {
        event.preventDefault(); // Prevents default browser behavior
        calculate();
    }
    // Backspace for deleting
    else if (key === 'Backspace') {
        deleteLast();
    }
    // Escape for clearing
    else if (key === 'Escape') {
        display.value = "0";
        shouldResetDisplay = false;
        updateFontSize()
    }

    //  Square Root keyboard shortcut (Press 'r' or 's')
    else if (key === 'r' || key === 's') {
        calculateSqrt();
    }
});


function appendNumber(num) { // Append number to display
    if (display.value === "0" || shouldResetDisplay) {
        display.value = num;// Replace display if it's "0" or should be reset
        shouldResetDisplay = false;// Clear the reset flag
        updateFontSize()
    } else {
        display.value += num;// Append number normally
        updateFontSize()
    }
}
function appendOperator(op) {// Append operator to display
    shouldResetDisplay = false;
    // Prevent starting with an operator if display is empty
    if (display.value === "") display.value = "0";
    display.value += op;
    updateFontSize()
}
function updateMemIndicator() {// Update memory indicator visibility
    if (memIndicator) {
        memIndicator.style.visibility = (memoryValue !== 0) ? 'visible' : 'hidden';
    }
}

function calculate() {  //calculate the result
    try {

        const result = eval(display.value);
        updateFontSize()

        if (isNaN(result) || !isFinite(result)) {
            display.value = "Error";
            shouldResetDisplay = true;
        } else {
            display.value = result;
            shouldResetDisplay = true; // Set flag: next number press will clear the result
        }
    } catch (e) {
        display.value = "Error"; // Show error on invalid expression
        shouldResetDisplay = true;
    }
}
function calculateSqrt() { //calculate square root
    display.value = Math.sqrt(display.value);
    shouldResetDisplay = true;
    updateFontSize()
}

function calculatePercent() {  //calculate percentage
    display.value = display.value / 100;
    shouldResetDisplay = true;
    updateFontSize()
}

function memoryClear() { //clear memory
    memoryValue = 0;
    updateMemIndicator();
    display.value = "0";
    shouldResetDisplay = true;
    updateFontSize()
}


function memoryAdd() { //add to memory
    try {
        const currentVal = parseFloat(display.value) || 0;
        memoryValue += currentVal
        updateMemIndicator();  // Update memory indicator
        display.value = "0";  // Clear display after adding to memory
    }
    catch (e) {
        display.value = "error";

    }
}
function memorySubtract() {  //subtract from memory
    try {
        const currentVal = parseFloat(display.value) || 0; // Get current display value
        memoryValue -= currentVal;
        updateMemIndicator();
        display.value = "0";
    }
    catch (e) {
        display.value = "error";
    }


}
function memoryRecall() {  //recall memory
    display.value = memoryValue;
    shouldResetDisplay = true;// Set flag to reset display on next number input


}
function deleteLast() {  // Delete the last character from the display
    const display = document.getElementById('display');

    // If there is only one character left, reset it to '0'
    if (display.value.length <= 1 || display.value === "Error") {
        display.value = "0";
        shouldResetDisplay = true;
    } else {
        // Remove the last character
        display.value = display.value.slice(0, -1);
        updateFontSize()
    }
}