var car = document.getElementById("car");
var road = document.getElementById("road");

var red = document.getElementById("red");
var yellow = document.getElementById("yellow");
var green = document.getElementById("green");

var carMove;
var carPos = 10;

var signalColor = "green"; 

function startCar() {
    carMove = setInterval(() => {
        carPos += 2;
        car.style.left = carPos + "px";

        if (signalColor === "red" && carPos > 250) {
            alert("Fine! You crossed on Red Signal 🚨");
            stopCar();
        }
    }, 50);
}

function stopCar() {
    clearInterval(carMove);
}

setInterval(() => {
    if (signalColor === "green") {
        signalColor = "yellow";
    } 
    else if (signalColor === "yellow") {
        signalColor = "red";
    } 
    else {
        signalColor = "green";
    }

    updateLights();
}, 2000);

function updateLights() {
    red.style.background = "#555";
    yellow.style.background = "#555";
    green.style.background = "#555";

    if (signalColor === "red") red.style.background = "red";
    if (signalColor === "yellow") yellow.style.background = "yellow";
    if (signalColor === "green") green.style.background = "lime";
}
