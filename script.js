let num1 = "";
let num2 = "";
let operator = "";

const display = document.getElementById("display");
const explanation = document.getElementById("explanation");

function appendNumber(number) {
    if (operator === "") {
        num1 += number;
        display.value = num1;
        explanation.textContent = `First number entered: ${num1}. Now pick an operator (+, -, *, /).`;
    } else {
        num2 += number;
        display.value = num2;
        explanation.textContent = `Ready to calculate: ${num1} ${operator} ${num2}. Press '=' for the answer.`;
    }
}

function chooseOperator(op) {
    if (num1 === "") {
        explanation.textContent = "Please enter a number first before choosing an operator!";
        return;
    }
    operator = op;
    explanation.textContent = `Operator '${op}' selected. Now enter your second number.`;
}

function calculate() {
    if (num1 === "" || num2 === "" || operator === "") return;

    let n1 = parseFloat(num1);
    let n2 = parseFloat(num2);
    let result = 0;
    let stepText = "";

    switch (operator) {
        case '+':
            result = n1 + n2;
            stepText = `Addition: Added ${n1} and ${n2} to get ${result}.`;
            break;
        case '-':
            result = n1 - n2;
            stepText = `Subtraction: Subtracted ${n2} from ${n1} to get ${result}.`;
            break;
        case '*':
            result = n1 * n2;
            stepText = `Multiplication: Multiplied ${n1} by ${n2} to get ${result}.`;
            break;
        case '/':
            if (n2 === 0) {
                explanation.textContent = "Error: Division by zero is undefined in math!";
                alert("Cannot divide by zero!");
                clearDisplay();
                return;
            }
            result = n1 / n2;
            stepText = `Division: Divided ${n1} into ${n2} equal parts to get ${result}.`;
            break;
    }

    display.value = result;
    explanation.textContent = stepText;

    num1 = result.toString();
    num2 = "";
    operator = "";
}

function clearDisplay() {
    num1 = "";
    num2 = "";
    operator = "";
    display.value = "";
    explanation.textContent = "Display cleared! Enter a new number to start.";
}
