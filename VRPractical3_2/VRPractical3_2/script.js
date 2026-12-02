let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, snowmen = [ ];


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")

  for(let i = 0; i < 20; i++){
    let x = rnd(-20,20);
    let z = rnd(-20,20);
    let snowman = new Snowman(x,z);
    snowmen.push(snowman);
  }
      
  loop();
})

function loop(){
  for(let snowman of snowmen){
    snowman.spin();
  }
    
  window.requestAnimationFrame(loop);
}