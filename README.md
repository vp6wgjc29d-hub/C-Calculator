 # Simple Calculator (C & Web Version)

A beginner-friendly calculator project built first in **C** and then recreated as an interactive web application using **HTML, CSS, and JavaScript**.

## 🔗 Live Demo
Try the web calculator here: https://vp6wgjc29d-hub.github.io/C-Calculator/

---

## 🧠 How It Works (C vs. JavaScript)
This project demonstrates how core programming logic stays the same across different languages:

1. **Storing Input:**
   - **In C:** Uses `scanf()` to read `num1`, `operator`, and `num2` from the terminal.
   - **In JavaScript:** Uses button click functions (`appendNumber()` and `chooseOperator()`) to store `num1`, `operator`, and `num2` as variables.
2. **Decision Making (`switch-case`):**
   - Both versions use a `switch (operator)` statement to match `+`, `-`, `*`, or `/` and run the matching math operation.
3. **Displaying Output:**
   - **In C:** Uses `printf()` to print the answer in the console.
   - **In JavaScript:** Updates the HTML `<input>` screen (`display.value = result`) and displays a step-by-step explanation.

---

## ✨ Features
- Addition (`+`), Subtraction (`-`), Multiplication (`*`), and Division (`/`)
- Division-by-zero error handling
- Built-in **Step-by-Step Math Helper** that explains every calculation
- Clear (`C`) button to reset calculations

---

## 📂 Project Files
- `calculator.c` — Console-based calculator written in C using `switch-case`
- `index.html` — Structure, buttons, and explanation box for the web calculator
- `style.css` — Styling and layout for the calculator interface
- `script.js` — Calculation logic and helper explanations in JavaScript

---

## 🚀 How to Run

### Web Version
1. Open the https://vp6wgjc29d-hub.github.io/C-Calculator/ in any browser, **or**
2. Download the repository and double-click `index.html`.

### C Program
1. Compile the code using GCC:
   ```bash
   gcc calculator.c -o calculator
   ```
2. Run the program:
   ```bash
   ./calculator
   ```
