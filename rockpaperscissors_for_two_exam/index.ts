// <<< Add global variables here (if needed). One (probably useful)
//     sample global variable is already included here:
const symbol : string[] = ["🐚", "🎶", "🍀"];

//variablen festlegen
let winner : string = "";
let playerOne : string = "";
let playerTwo : string = "";
let currentPlayer : string = "";
 
function setup() {
    createCanvas(360, 120);
    background("white");
    noStroke();
    drawBoard();
    showText("Player 1 ist dran");

}

function mouseClicked() {
    // <<< Add setup code here
    if ([winner]) {
    
    fill("yellow");
    text("playerOne", width / 3, height, width / 3, height);
    fill("blue");
    text("playerTwo", width * 2 / 3, height, width * 2 / 3, height);
    fill("red");
    text("currentPlayer", )

    //text("winner")
}

 
    // <<< Add mouse click handling code here

