// Variables to store numbers and operator (just like in C!)
let num1 = "";
let num2 = "";
let operator = "";

const display = document.getElementById("display");

// Function to add clicked numbers to the screen
function appendNumber(number) {
    if (operator === "") {
        num1 += number;
        display.value = num1;
    } else {
        num2 += number;
        display.value = num2;
    }
}

// Function to save the chosen operator (+, -, *, /)
function chooseOperator(op) {
    if (num1 === "") return; // Don't allow operator before first number
    operator = op;
}

// Function to perform the calculation using switch-case
function calculate() {
    if (num1 === "" || num2 === "" || operator === "") return;

    // Convert text strings to floating-point numbers
    let n1 = parseFloat(num1);
    let n2 = parseFloat(num2);
    let result = 0;

    switch (operator) {
        case '+':
            result = n1 + n2;
            break;
        case '-':
            result = n1 - n2;
            break;
        case '*':
            result = n1 * n2;
            break;
        case '/':
            if (n2 === 0) {
                alert("Cannot divide by zero!");
                clearDisplay();
                return;
            }
            result = n1 / n2;
            break;
    }

    display.value = result;
    
    // Reset variables so you can keep calculating with the result
    num1 = result.toString();
    num2 = "";
    operator = "";
}

// Function to reset everything when 'C' is clicked
function clearDisplay() {
    num1 = "";
    num2 = "";
    operator = "";
    display.value = "";
}
