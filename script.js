function getDisplay() {
    return document.getElementById("display");
}

function appendValue(value) {
    getDisplay().value += value;
}

function clearDisplay() {
    getDisplay().value = "";
}

function deleteLast() {
    getDisplay().value = getDisplay().value.slice(0, -1);
}

function calculate() {
    getDisplay().value = eval(getDisplay().value);
}
