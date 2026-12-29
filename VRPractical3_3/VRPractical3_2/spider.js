class Spider{
  constructor(x,y,z,direction){
    this.x = x;
    this.y = y;
    this.z = z;
    this.direction = direction;

    this.amt = 0.02;
    let hit = false;
    this.a = 0;
    this.da = 1;

    this.obj = document.createElement("a-sphere");
    this.obj.setAttribute("material","src: #spiderskin");
    this.obj.setAttribute("radius", .3);
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    scene.append(this.obj);
  }

  move(){
    if(this.direction == "v"){
      this.x += this.amt;
    }
    else if(this.direction == "h"){
      this.z += this.amt;
    }

    for(let w of walls){
      if(distance(w.obj, this.obj) < 1){
        hit = true;
      }
    }

    if(hit){
      this.amt = -this.amt;
    }
    this.obj.setAttribute("position",{x:this.x, y:this.y, z:this.z});
  }
}