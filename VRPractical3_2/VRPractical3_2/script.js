let scene, cars = [] , lights =[] , cones =[] , houses=[];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
for(let c = -20; c < 20; c += 5){
  cars.push(new Car(0,c));
}
for(let c = -15; c < 20; c += 10){
    lights.push(new TrafficLight(5,c));
}

for(let c = -10; c < 10; c += 5) {
  cones.push(new Cone(3,c));
}
for(let c = -10; c <= 20; c += 20) {
  houses.push(new House(-6,c));
}
  loop();
})

function loop(){
  for(let car of cars){
    car.update();
  }
  for(let cone of cones) {
  cone.update();
}
  for(let house of houses) {
  house.update();
}

  window.requestAnimationFrame(loop);
}