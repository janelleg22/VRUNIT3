let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, coins=[],  walls=[] , time_text, t = 60 , score_text, score = 0 , camera, doors =[] , spiders=[];
let maze = [
  "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "---c---x-----x--------c--------x",
  "x-xxxx-x-xxx-x-xxxxxxx-xxxxxx--x",
  "x------x---x-x-----x---x----x--x",
  "xxxxxx-xxx-x-xxxxx-x-xxx-xx-x--x",
  "x----x-----x-----x-x------x-x--x",
  "x-xx-xdxxxxx-xxx-x-xxxxxx-x-xxdx",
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
  "xx-xxxxdxx-x-xxxxxxx-x-xxx-x-x-x",
  "x------c--x-------x-------x----x",
  "x-xxxxxxx-xxxxxxx-x-xxxxxx-xxx-x",
  "x-------x----c--x-x-------x----x",
  "x-xxxxx-xxxdxxx-x-xxxxxx-xxxxx-x",
  "x-----x---------x------c-------x",
  "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx-x",
];


window.addEventListener("DOMContentLoaded",function() {
    scene = document.querySelector("a-scene");
    time_text = document.getElementById("time");
    score_text = document.getElementById("score");
    camera = document.querySelector("a-camera");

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
        let wall = new Wall(c, 1, r);
        walls.push(wall);
      }
      else if(spot == "c"){
        let coin = new Coin(c, 1, r);
        coins.push(coin);
      }
      else if(spot == "d"){
        let door = new Door(c, 1, r);
        doors.push(door);
      }
    }

  }
  let spider1 = new Spider(2, 1, 3, "v");
  spiders.push(spider1);

  let spider2 = new Spider(2, 1, 9, "v");
  spiders.push(spider2);

  let spider3 = new Spider(2, 1, 19, "v");
  spiders.push(spider3);

  let spider4 = new Spider(6, 1, 4, "h");
  spiders.push(spider4);

  let spider5 = new Spider(18, 1, 4, "h");
  spiders.push(spider5);

  let spider6 = new Spider(30, 1, 18, "h");
  spiders.push(spider6);

  countdown();
  setTimeout(loop, 200);  

})
function countdown(){
  time_text.setAttribute("value",`Time: ${t}`);
  t--;
  setTimeout(countdown,1000);
}

function loop(){
  for(let i = 0; i < coins.length; i++){
    coins[i].spin();
    coins[i].update();
  }

  for(let door of doors){
    if(distance(door.obj,camera) < 1.7){
      door.drop = true;
      console.log(1);
    }
    if(door.drop){
      door.obj.object3D.position.y -= 0.025;
    }
  }

  for(let spider of spiders){
    spider.move();
  }

  
  window.requestAnimationFrame( loop );
}
function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));
  return d;
}