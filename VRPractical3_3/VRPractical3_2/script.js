let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let time_text, t = 60 , score_text, score = 0;
let maze = [
  "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "---c---x-----x--------c--------x",
  "x-xxxx-x-xxx-x-xxxxxxx-xxxxxx--x",
  "x------x---x-x-----x---x----x--x",
  "xxxxxx-xxx-x-xxxxx-x-xxx-xx-x--x",
  "x----x-----x-----x-x------x-x--x",
  "x-xx-xxxxxxx-xxx-x-xxxxxx-x-xxxx",
  "x--x-----c---x---x---c--x-x----x",
  "x-xxxx-xxxxxxx-xxxxxxx--x-xxx--x",
  "x------x-----x-------x--x---x--x",
  "xxxxxx-x-xxx-xxxxxxx-x-xxxx-x--x",
  "x----x-x---x----c--x-x----x-x--x",
  "x-xx-x-xxx-xxxxxxx-x-xxxx-x-xx-x",
  "x-c--x---c--x----x-x------x--x-x",
  "x-xxxx-xxxxx-xxx-x-xxxxx-x-xxxxx",
  "x----x------x---x---c--x-x---x-x",
  "x-xx-xxxxxxx-x-xxxxxxx-x-xxx-x-x",
  "x--x-------x-x---c---x-x---x-x-x",
  "xx-xxxxxxx-x-xxxxxxx-x-xxx-x-x-x",
  "x------c--x-------x-------x----x",
  "x-xxxxxxx-xxxxxxx-x-xxxxxx-xxx-x",
  "x-------x----c--x-x-------x----x",
  "x-xxxxx-xxxxxxx-x-xxxxxx-xxxxx-x",
  "x-----x---------x------c-------x",
  "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx-x",
];
/* Challenge 2
   Add appropriate classes to use as objects in your map.  Choose characters to represent these objects and position them on the map.   In Challenge 5 and 6, you will generate the map using the character representation of the objects you chose to place in the world. Get Creative!
*/

let scene, coins=[];

window.addEventListener("DOMContentLoaded",function() {
    scene = document.querySelector("a-scene");
    time_text = document.getElementById("time");
    score_text = document.getElementById("score");

  for(let r = 0; r < maze.length; r++){
    /* Challenge 3
      Choose a technique to traverse the each character in the string.
    */ 
    let row = maze[r];
    let cols = row.split("");

    for(let c = 0; c < cols.length; c++){
      let spot = cols[c];

    /* Challenge 4
       Make an appropriate decision based on the characters you chose to enter 
       in the maze.  Create an instance of the corresponding object.
    */
         if(spot == "x"){
        new Wall(c, 1, r);
      }
      else if(spot == "c"){
        let coin = new Coin(c, 1, r);
        coins.push(coin);
      }

    }

  }
  countdown();
  loop();  

})
function countdown(){
  time_text.setAttribute("value",`Time: ${t}`);
  t--;
  setTimeout(countdown,1000);
}

function loop(){
  score_text.setAttribute("value",`Score: ${score}`);

  for(let i = 0; i < coins.length; i++){
    coins[i].spin();
    coins[i].update();
  }
  window.requestAnimationFrame( loop );
}