console.log("website is up and running");
var red = document.querySelector("#red");
var green = document.querySelector("#green");
var blue = document.querySelector("#blue");
var yellow = document.querySelector("#yellow");
var reset = document.querySelector("#reset");


red.addEventListener("click", function() {
    document.body.style.backgroundColor = "red";
});

green.addEventListener("click", function() {
    document.body.style.backgroundColor = "green";
});

blue.addEventListener("click", function() {
    document.body.style.backgroundColor = "blue";
});

yellow.addEventListener("click", function() {
    document.body.style.backgroundColor = "yellow";
});

reset.addEventListener("click", function() {
    document.body.style.backgroundColor = "white";
});