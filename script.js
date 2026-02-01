let display = document.getElementById("display");
let hint = document.getElementById("hint");

let expression = "";

// Display update helper
function show(value, msg = "") {
  display.value = value;
  hint.textContent = msg;
}

// Number/operator press
function press(value) {
  expression += value;
  show(expression, "");
}

// Clear all
function clearDisplay() {
  expression = "";
  show("", "");
}

// Delete last char
function deleteOne() {
  expression = expression.slice(0, -1);
  show(expression, "");
}

// Calculate result
function calculate() {
  try {
    let result = eval(expression || "0");
    expression = String(result);
    show(expression, "Result");
  } catch (err) {
    expression = "";
    show("Error", "Invalid");
  }
}

// Helper: current value (expression থাকলে eval, না থাকলে display)
function getValue() {
  if (expression.trim() !== "") {
    return Number(eval(expression));
  }
  return Number(display.value || 0);
}

// F → C
function convertF2C() {
  try {
    let f = getValue();
    let c = (f - 32) * (5 / 9);
    expression = c.toFixed(2);
    show(expression, "Fahrenheit → Celsius");
  } catch {
    expression = "";
    show("Error", "Conversion failed");
  }
}

// C → F
function convertC2F() {
  try {
    let c = getValue();
    let f = (c * 9 / 5) + 32;
    expression = f.toFixed(2);
    show(expression, "Celsius → Fahrenheit");
  } catch {
    expression = "";
    show("Error", "Conversion failed");
  }
}

// C → K
function convertC2K() {
  try {
    let c = getValue();
    let k = c + 273.15;
    expression = k.toFixed(2);
    show(expression, "Celsius → Kelvin");
  } catch {
    expression = "";
    show("Error", "Conversion failed");
  }
}

// initial
show("", "");
