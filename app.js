function square(num1) {
    function multiply(num2) {
        return num1 * num2;
    }
    return multiply;
}

function squareIt() {
    let num = document.getElementById("numInput").value;

    if(num === "") {
        alert("Please enter a number!");
        return;
    }

    num = Number(num);

    let myfunction = square(num);
    let result = myfunction(num);

    alert("The square of " + num + " is " + result);
}
