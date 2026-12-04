let scene;
let cars = [];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
  for(let r = -10; r < 10; r += 2)
    for(let c = -10; c < 10; c += 2)
      cars.push(new Car(r,c))
      
  loop();
})

function loop(){
  for(let car of Cars){
    car.update();
  }
    
  window.requestAnimationFrame(loop);
}