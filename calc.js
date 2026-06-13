function appendValue(value) {
let screen = document.getElementById("display");
screen.value += value;
}

function handlePercentage() {
let screen = document.getElementById("display");
screen.value = screen.value/100;
}

function clearA() {
document.getElementById("display").value = "";
}

function calculateW() {
    try{
      const result=eval(document.getElementById("display").value);
      document.getElementById("display").value = result

    } catch (error) {
        document.getElementById("display").value = "error";
    }
}
