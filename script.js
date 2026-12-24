const display = document.getElementById("display");
let newNumber = true;

function add(value) {
    if (newNumber || display.value === "Error") {
        display.value = "";
        newNumber = false;
    }
    display.value += value;
}

function clearAll() {
    display.value = "0";
    newNumber = true;
}

function deleteLast() {
    display.value = display.value.slice(0, -1) || "0";
    newNumber = false;
}

function calculate() {
    try {
        const expression = display.value;

        if (!/^[0-9+\-*/%. ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        const answer = Function('"use strict"; return (' + expression + ')')();

        display.value = Number.isFinite(answer) ? answer : "Error";
    } catch {
        display.value = "Error";
    }

    newNumber = true;
}
