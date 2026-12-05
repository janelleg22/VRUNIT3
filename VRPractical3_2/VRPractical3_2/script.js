let scene, cars = [] , lights =[];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
for(let c = -20; c < 20; c += 5){
  cars.push(new Car(0,c));
}
for(let c = -15; c < 20; c += 10){
    lights.push(new TrafficLight(5,c));
  }
  loop();
})

function loop(){
  for(let car of cars){
    car.update();
  }
    
  window.requestAnimationFrame(loop);
}